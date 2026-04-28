import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Appointment from "@/lib/models/Appointment";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, phone, date, time, message } = body;

    if (!name || !email || !phone || !date || !time) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // 1. Check if date/time is in the past
    const requestedDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    if (requestedDateTime < now) {
      return NextResponse.json(
        { message: "Cannot book appointments in the past" },
        { status: 400 }
      );
    }

    // 2. Check for double booking (accepted appointments only)
    const existingAppointment = await Appointment.findOne({
      date,
      time,
      status: "accepted"
    });

    if (existingAppointment) {
      return NextResponse.json(
        { message: "This time slot is already booked and confirmed. Please choose another time." },
        { status: 409 }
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

    return NextResponse.json(
      { message: "Appointment booked successfully", appointment },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
