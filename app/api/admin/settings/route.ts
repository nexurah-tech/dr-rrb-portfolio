import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Settings from "@/lib/models/Settings";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export async function GET() {
  try {
    await connectDB();
    const launchTime = await Settings.findOne({ key: 'launch_time' });
    
    // Return the value or the environment fallback
    return NextResponse.json({ 
      launch_time: launchTime?.value || process.env.NEXT_PUBLIC_LAUNCH_TIME || '2026-05-01T09:00:00+05:30' 
    });
  } catch (error) {
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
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

    const { launch_time } = await req.json();
    if (!launch_time) {
      return NextResponse.json({ message: "Launch time is required" }, { status: 400 });
    }

    await connectDB();
    await Settings.findOneAndUpdate(
      { key: 'launch_time' },
      { value: launch_time },
      { upsert: true, new: true }
    );

    return NextResponse.json({ message: "Settings updated successfully" });
  } catch (error) {
    console.error("Settings update error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
