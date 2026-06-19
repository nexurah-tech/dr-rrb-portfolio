import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MAX_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];

// POST - upload an image to Cloudinary (passkey verified server-side)
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const passkey = formData.get('passkey');
    const file = formData.get('file');

    if (passkey !== process.env.BLOG_ADMIN_PASSKEY) {
      return NextResponse.json({ success: false, error: 'Invalid passkey' }, { status: 401 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 });
    }

    if (!ALLOWED.includes(file.type)) {
      return NextResponse.json({ success: false, error: 'Unsupported file type' }, { status: 415 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ success: false, error: 'File exceeds 10MB limit' }, { status: 413 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());

    const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: 'blog', resource_type: 'image' }, (error, res) => {
          if (error || !res) reject(error || new Error('Upload failed'));
          else resolve(res as { secure_url: string });
        })
        .end(bytes);
    });

    return NextResponse.json({ success: true, url: result.secure_url });
  } catch (error) {
    console.error('POST /api/blog/upload error:', error);
    return NextResponse.json({ success: false, error: 'Upload failed' }, { status: 500 });
  }
}
