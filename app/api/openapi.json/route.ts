import { CLINIC_INFO } from "@/lib/appointments";
import { corsOptionsResponse, jsonWithCors } from "@/lib/cors";
import { getSiteUrl } from "@/lib/seo";

export async function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET() {
  const siteUrl = getSiteUrl();

  const spec = {
    openapi: "3.1.0",
    info: {
      title: "Dr. RRB Pain Care — Appointment Booking API",
      version: "1.0.0",
      description: `Book and check consultation appointments with ${CLINIC_INFO.doctor} at ${CLINIC_INFO.name} (${CLINIC_INFO.address}). Working hours: ${CLINIC_INFO.workingHoursDisplay}.`,
      contact: {
        name: CLINIC_INFO.name,
        url: siteUrl,
      },
    },
    servers: [
      {
        url: siteUrl,
        description: "Production server",
      },
    ],
    paths: {
      "/api/appointments/availability": {
        get: {
          operationId: "checkAppointmentAvailability",
          summary: "Check available appointment slots for a date",
          description:
            "Returns available 30-minute time slots in Asia/Kolkata (IST) for the requested date (Mon–Sat, 10:00–13:00 and 16:00–20:00).",
          parameters: [
            {
              name: "date",
              in: "query",
              required: true,
              description: "Date in YYYY-MM-DD format (e.g., 2026-12-28).",
              schema: {
                type: "string",
                pattern: "^\\d{4}-\\d{2}-\\d{2}$",
              },
            },
          ],
          responses: {
            "200": {
              description: "Available and booked time slots for the date",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      date: { type: "string" },
                      dayOfWeek: { type: "string" },
                      isOpen: { type: "boolean" },
                      timezone: { type: "string" },
                      workingHours: { type: "string" },
                      availableSlots: {
                        type: "array",
                        items: { type: "string" },
                      },
                      bookedSlots: {
                        type: "array",
                        items: { type: "string" },
                      },
                    },
                  },
                },
              },
            },
            "400": {
              description: "Invalid date format or missing date parameter",
            },
          },
        },
      },
      "/api/appointments": {
        post: {
          operationId: "bookAppointment",
          summary: "Book a new appointment",
          description:
            "Creates a consultation appointment request at Dr. RRB Pain Care. Always check availability first and confirm patient details before calling.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "email", "phone", "date", "time"],
                  properties: {
                    name: {
                      type: "string",
                      description: "Patient full name (min 2 characters)",
                    },
                    email: {
                      type: "string",
                      format: "email",
                      description: "Patient email address",
                    },
                    phone: {
                      type: "string",
                      description: "Patient phone number (min 10 digits)",
                    },
                    date: {
                      type: "string",
                      description: "Appointment date in YYYY-MM-DD format",
                    },
                    time: {
                      type: "string",
                      description:
                        "Appointment time in 24-hour HH:MM format (e.g., 10:30 or 16:30)",
                    },
                    message: {
                      type: "string",
                      description: "Optional brief description of symptoms or condition",
                    },
                  },
                },
              },
            },
          },
          responses: {
            "201": {
              description: "Appointment booked successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                      confirmation: {
                        type: "object",
                        properties: {
                          appointmentId: { type: "string" },
                          status: { type: "string" },
                          patientName: { type: "string" },
                          date: { type: "string" },
                          time: { type: "string" },
                          timezone: { type: "string" },
                          clinic: { type: "string" },
                          address: { type: "string" },
                          phone: { type: "string" },
                          note: { type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
            "400": {
              description: "Validation error (missing fields, past date, or outside clinic hours)",
            },
            "409": {
              description: "Requested time slot is already booked and confirmed",
            },
          },
        },
      },
      "/api/appointments/{id}": {
        get: {
          operationId: "getAppointmentStatus",
          summary: "Check appointment confirmation status",
          description:
            "Retrieves the status (pending, accepted, or rejected) of an appointment using its ID and the patient email.",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              description: "Appointment ID returned from bookAppointment",
              schema: { type: "string" },
            },
            {
              name: "email",
              in: "query",
              required: true,
              description: "Patient email address used during booking",
              schema: { type: "string", format: "email" },
            },
          ],
          responses: {
            "200": {
              description: "Appointment status details",
            },
            "404": {
              description: "Appointment not found",
            },
          },
        },
      },
    },
  };

  return jsonWithCors(spec, 200);
}
