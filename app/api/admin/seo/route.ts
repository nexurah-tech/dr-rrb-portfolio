import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import connectDB from '@/lib/db';
import SeoMetadata from '@/lib/models/SeoMetadata';

export async function GET() {
  try {
    await connectDB();
    const records = await SeoMetadata.find({}).sort({ updatedAt: -1 }).lean();
    return NextResponse.json(records);
  } catch (error: any) {
    console.error('API /api/admin/seo GET error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to fetch SEO records' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { path, ...seoData } = body;

    if (!path || typeof path !== 'string' || !path.trim()) {
      return NextResponse.json({ message: 'Path is required' }, { status: 400 });
    }

    const cleanPath = path.trim().startsWith('/') ? path.trim() : `/${path.trim()}`;

    const updatedRecord = await SeoMetadata.findOneAndUpdate(
      { path: cleanPath },
      { $set: { path: cleanPath, ...seoData } },
      { new: true, upsert: true }
    );

    // Trigger instant cache revalidation for the updated page and sitemap
    try {
      revalidatePath(cleanPath);
      revalidatePath('/sitemap.xml');
    } catch (e) {
      console.warn(`Could not revalidate path ${cleanPath}:`, e);
    }

    return NextResponse.json({
      message: 'SEO metadata saved successfully',
      data: updatedRecord,
    });
  } catch (error: any) {
    console.error('API /api/admin/seo POST error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to save SEO metadata' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const path = searchParams.get('path');

    if (!path) {
      return NextResponse.json({ message: 'Path parameter is required' }, { status: 400 });
    }

    await connectDB();
    const cleanPath = path.trim().startsWith('/') ? path.trim() : `/${path.trim()}`;
    await SeoMetadata.deleteOne({ path: cleanPath });

    try {
      revalidatePath(cleanPath);
      revalidatePath('/sitemap.xml');
    } catch (e) {
      console.warn(`Could not revalidate path ${cleanPath}:`, e);
    }

    return NextResponse.json({ message: 'SEO metadata deleted successfully' });
  } catch (error: any) {
    console.error('API /api/admin/seo DELETE error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to delete SEO metadata' },
      { status: 500 }
    );
  }
}
