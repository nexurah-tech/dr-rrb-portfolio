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
      from: `"Dr. RRB Pain Care" <${process.env.MAIL_USER}>`,
      to: appointment.email,
      subject: `Appointment ${status.charAt(0).toUpperCase() + status.slice(1)} - Dr. RRB Pain Care`,
      text: `Dear ${appointment.name}, your appointment on ${appointment.date} at ${appointment.time} has been ${status}. ${status === "accepted" ? "Please arrive 10 minutes before your scheduled time." : "If you have any questions, please contact us."}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1e293b; background-color: #f8fafc; line-height: 1.6;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
            <div style="background-color: ${status === "accepted" ? "#0F52BA" : "#e11d48"}; padding: 30px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.025em;">
                Appointment ${status.charAt(0).toUpperCase() + status.slice(1)}
              </h1>
            </div>
            
            <div style="padding: 40px; background-color: #ffffff;">
              <p style="font-size: 16px; margin-top: 0;">Dear <strong>${appointment.name}</strong>,</p>
              
              <p style="font-size: 15px; color: #475569;">
                This is to inform you that your appointment request for <strong>${appointment.date}</strong> at <strong>${appointment.time}</strong> has been <strong>${status}</strong> by our clinical team.
              </p>
              
              <div style="margin: 30px 0; padding: 20px; border-radius: 8px; background-color: #f1f5f9; border-left: 4px solid ${status === "accepted" ? "#0F52BA" : "#e11d48"};">
                <p style="margin: 0; font-size: 14px; font-weight: 600;">Details:</p>
                <p style="margin: 5px 0 0; font-size: 14px; color: #64748b;">
                  Date: ${appointment.date}<br/>
                  Time: ${appointment.time}
                </p>
              </div>
              
              ${
                status === "accepted"
                  ? `<div style="color: #0F52BA; font-weight: 500; font-size: 15px; margin-bottom: 20px;">
                       We look forward to your visit. Please arrive 10 minutes prior to your scheduled time.
                     </div>`
                  : `<div style="color: #e11d48; font-weight: 500; font-size: 15px; margin-bottom: 20px;">
                       We apologize that we cannot accommodate this specific request. Feel free to book another slot.
                     </div>`
              }
              
              <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #94a3b8;">
                <p style="margin: 0;">Warm regards,</p>
                <p style="margin: 5px 0 0; font-weight: 700; color: #0F52BA;">Dr. RajaRajan Balasubramanian</p>
                <p style="margin: 2px 0 0;">Interventional Pain Specialist</p>
              </div>
            </div>
            
            <div style="padding: 20px; text-align: center; background-color: #f8fafc; font-size: 11px; color: #94a3b8;">
              This is an automated message. Please do not reply directly to this email.
            </div>
          </div>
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
