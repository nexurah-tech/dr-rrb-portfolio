import connectDB from "@/lib/db";
import Appointment from "@/lib/models/Appointment";
import { getSiteUrl } from "@/lib/seo";

export const CLINIC_INFO = {
  name: "Dr. RRB Pain Care",
  doctor:
    "Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB (Pain Medicine), FIPM, FIPP (WIP, USA), DABRM (USA)",
  specialty:
    "Interventional Pain Management & Regenerative Medicine (Non-Surgical)",
  address: "1/164, GST Road, Singaperumal Koil, Tamil Nadu 603204, India",
  phone: "+91 96773 75851",
  whatsapp: "+91 96773 75851",
  timezone: "Asia/Kolkata",
  workingHoursDisplay: "Mon - Sat: 10:00 AM - 1:00 PM & 4:00 PM - 8:00 PM IST (Closed Sundays)",
  morningSlots: ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"],
  eveningSlots: [
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
  ],
  conditionsTreated: [
    "Low Back Pain & Sciatica",
    "Neck Pain & Cervical Spondylosis",
    "Knee Osteoarthritis (PRP, BMAC, Genicular RF Ablation)",
    "Frozen Shoulder",
    "Hip & Tailbone Pain (Coccydynia)",
    "Headache & Migraine",
    "Elbow, Wrist & Foot Pain",
    "Vascular & Cancer Pain",
  ],
} as const;

export const ALL_CLINIC_SLOTS = [
  ...CLINIC_INFO.morningSlots,
  ...CLINIC_INFO.eveningSlots,
];

export interface BookingInput {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  message?: string;
}

export class BookingError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Returns current date/time in Asia/Kolkata (IST, UTC+05:30). */
function getNowInIST(): Date {
  const now = new Date();
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  return new Date(now.getTime() + istOffsetMs);
}

/** Parses YYYY-MM-DD as an IST calendar date and returns day of week (0 = Sun..6 = Sat). */
function getDayOfWeekIST(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function getDayName(dayIndex: number): string {
  return [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ][dayIndex];
}

function isTimeWithinClinicHours(timeStr: string): boolean {
  const [hh, mm] = timeStr.split(":").map(Number);
  const minutes = hh * 60 + mm;
  const inMorning = minutes >= 10 * 60 && minutes < 13 * 60;
  const inEvening = minutes >= 16 * 60 && minutes < 20 * 60;
  return inMorning || inEvening;
}

export function validateAppointmentDateTime(date: string, time: string): void {
  if (!DATE_REGEX.test(date)) {
    throw new BookingError(
      "Invalid date format. Use YYYY-MM-DD (e.g., 2026-12-28).",
      400
    );
  }
  if (!TIME_REGEX.test(time)) {
    throw new BookingError(
      "Invalid time format. Use 24-hour HH:MM (e.g., 10:30 or 16:30).",
      400
    );
  }

  const requestedIST = new Date(`${date}T${time}:00+05:30`);
  if (Number.isNaN(requestedIST.getTime())) {
    throw new BookingError("Invalid date or time value.", 400);
  }

  if (requestedIST.getTime() < Date.now()) {
    throw new BookingError("Cannot book appointments in the past.", 400);
  }

  const dayOfWeek = getDayOfWeekIST(date);
  if (dayOfWeek === 0) {
    throw new BookingError(
      "The clinic is closed on Sundays. Please choose Monday through Saturday.",
      400
    );
  }

  if (!isTimeWithinClinicHours(time)) {
    throw new BookingError(
      "Requested time is outside clinic hours. Available hours are 10:00–13:00 and 16:00–20:00 IST (Mon–Sat).",
      400
    );
  }
}

export async function getAvailableSlots(date: string) {
  if (!DATE_REGEX.test(date)) {
    throw new BookingError(
      "Invalid date format. Use YYYY-MM-DD (e.g., 2026-12-28).",
      400
    );
  }

  const dayOfWeek = getDayOfWeekIST(date);
  const dayName = getDayName(dayOfWeek);

  if (dayOfWeek === 0) {
    return {
      date,
      dayOfWeek: dayName,
      isOpen: false,
      timezone: CLINIC_INFO.timezone,
      workingHours: CLINIC_INFO.workingHoursDisplay,
      availableSlots: [] as string[],
      bookedSlots: [] as string[],
      note: "Clinic is closed on Sundays.",
    };
  }

  const istNow = getNowInIST();
  const todayIST = istNow.toISOString().slice(0, 10);

  if (date < todayIST) {
    return {
      date,
      dayOfWeek: dayName,
      isOpen: false,
      timezone: CLINIC_INFO.timezone,
      workingHours: CLINIC_INFO.workingHoursDisplay,
      availableSlots: [] as string[],
      bookedSlots: [] as string[],
      note: "Requested date is in the past.",
    };
  }

  await connectDB();
  const acceptedAppointments = await Appointment.find({
    date,
    status: "accepted",
  })
    .select("time -_id")
    .lean();

  const bookedSlots = acceptedAppointments.map((a: { time: string }) => a.time);
  const bookedSet = new Set(bookedSlots);

  const currentMinutesIST = istNow.getUTCHours() * 60 + istNow.getUTCMinutes();

  const availableSlots = ALL_CLINIC_SLOTS.filter((slot) => {
    if (bookedSet.has(slot)) return false;
    if (date === todayIST) {
      const [hh, mm] = slot.split(":").map(Number);
      if (hh * 60 + mm <= currentMinutesIST) return false;
    }
    return true;
  });

  return {
    date,
    dayOfWeek: dayName,
    isOpen: true,
    timezone: CLINIC_INFO.timezone,
    workingHours: CLINIC_INFO.workingHoursDisplay,
    availableSlots,
    bookedSlots,
  };
}

export async function createAppointmentBooking(input: BookingInput) {
  const name = input.name?.trim();
  const email = input.email?.trim();
  const phone = input.phone?.trim();
  const date = input.date?.trim();
  const time = input.time?.trim();
  const message = input.message?.trim();

  if (!name || !email || !phone || !date || !time) {
    throw new BookingError("Missing required fields: name, email, phone, date, time.", 400);
  }

  if (name.length < 2) {
    throw new BookingError("Name must be at least 2 characters.", 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new BookingError("Invalid email address.", 400);
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) {
    throw new BookingError("Phone number must contain at least 10 digits.", 400);
  }

  validateAppointmentDateTime(date, time);

  await connectDB();

  const existingAppointment = await Appointment.findOne({
    date,
    time,
    status: "accepted",
  });

  if (existingAppointment) {
    throw new BookingError(
      "This time slot is already booked and confirmed. Please choose another time.",
      409
    );
  }

  const appointment = await Appointment.create({
    name,
    email,
    phone,
    date,
    time,
    message,
  });

  const siteUrl = getSiteUrl();

  return {
    message: "Appointment booked successfully",
    appointment,
    confirmation: {
      appointmentId: String(appointment._id),
      status: appointment.status,
      patientName: appointment.name,
      date: appointment.date,
      time: appointment.time,
      timezone: CLINIC_INFO.timezone,
      clinic: CLINIC_INFO.name,
      address: CLINIC_INFO.address,
      phone: CLINIC_INFO.phone,
      note: "Your appointment request is pending clinical confirmation. You will receive an email once confirmed. For urgent assistance, call or WhatsApp +91 96773 75851.",
      bookingUrl: `${siteUrl}/appointments`,
    },
  };
}

export async function getAppointmentStatus(id: string, email: string) {
  if (!id || !email) {
    throw new BookingError("Both appointment id and email are required.", 400);
  }

  await connectDB();
  const appointment = await Appointment.findById(id).lean() as
    | {
        _id: unknown;
        name: string;
        email: string;
        date: string;
        time: string;
        status: string;
        message?: string;
        createdAt?: Date;
      }
    | null;

  if (!appointment || appointment.email.toLowerCase() !== email.trim().toLowerCase()) {
    throw new BookingError("Appointment not found.", 404);
  }

  return {
    appointmentId: String(appointment._id),
    name: appointment.name,
    date: appointment.date,
    time: appointment.time,
    status: appointment.status,
    message: appointment.message || null,
    clinic: CLINIC_INFO.name,
    address: CLINIC_INFO.address,
    phone: CLINIC_INFO.phone,
  };
}
