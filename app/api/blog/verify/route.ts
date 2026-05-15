import { NextRequest, NextResponse } from 'next/server';

// POST - verify passkey (used for login and action confirmation)
export async function POST(req: NextRequest) {
  try {
    const { passkey } = await req.json();
    const valid = passkey === process.env.BLOG_ADMIN_PASSKEY;
    return NextResponse.json({ success: valid });
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
