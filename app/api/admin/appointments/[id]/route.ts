import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Appointment from "@/lib/models/Appointment";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import nodemailer from "nodemailer";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token")?.value;

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
      jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();
    const { status } = body;

    if (!["accepted", "rejected"].includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    const { id } = await params;
    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!appointment) {
      return NextResponse.json(
        { message: "Appointment not found" },
        { status: 404 }
      );
    }

    // Send email to patient
    const mailOptions = {
      from: process.env.MAIL_USER,
      to: appointment.email,
      subject: `Appointment ${status.charAt(0).toUpperCase() + status.slice(1)} - Dr. RRB Portfolio`,
      text: `Dear ${appointment.name}, your appointment on ${appointment.date} at ${appointment.time} has been ${status}. ${status === "accepted" ? "Please arrive 10 minutes before your scheduled time." : "If you have any questions, please contact us."}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: ${status === "accepted" ? "#2e7d32" : "#c62828"};">
            Appointment ${status.charAt(0).toUpperCase() + status.slice(1)}
          </h2>
          <p>Dear <strong>${appointment.name}</strong>,</p>
          <p>Your appointment request for <strong>${appointment.date}</strong> at <strong>${appointment.time}</strong> has been <strong>${status}</strong>.</p>
          ${
            status === "accepted"
              ? "<p style='color: #2e7d32;'>We look forward to seeing you. Please arrive 10 minutes before your scheduled time.</p>"
              : "<p style='color: #c62828;'>We regret that we cannot accommodate your request at this time. Please contact us if you would like to reschedule.</p>"
          }
          <br/>
          <p>Best regards,</p>
          <p><strong>Dr. RRB Clinic Team</strong></p>
        </div>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
      // We don't fail the whole request if email fails, but maybe we should log it
    }

    return NextResponse.json(appointment);
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
