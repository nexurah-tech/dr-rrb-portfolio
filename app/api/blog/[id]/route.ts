import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import BlogPost from '@/lib/models/BlogPost';
import { slugify } from '@/lib/utils';

type Params = { params: Promise<{ id: string }> };

// GET single post (admin use)
export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    await connectDB();
    const post = await BlogPost.findById(id).lean();
    if (!post) return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    return NextResponse.json({ success: true, post });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch post' }, { status: 500 });
  }
}

// PUT update post
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { passkey, ...data } = body;

    if (passkey !== process.env.BLOG_ADMIN_PASSKEY) {
      return NextResponse.json({ success: false, error: 'Invalid passkey' }, { status: 401 });
    }

    await connectDB();

    if (data.title) {
      const baseSlug = slugify(data.title);
      let finalSlug = baseSlug;
      let count = 1;
      while (await BlogPost.findOne({ slug: finalSlug, _id: { $ne: id } })) {
        finalSlug = `${baseSlug}-${count}`;
        count++;
      }
      data.slug = finalSlug;
    }

    const post = await BlogPost.findByIdAndUpdate(id, data, { new: true });
    if (!post) return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    return NextResponse.json({ success: true, post });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update post' }, { status: 500 });
  }
}

// DELETE post
export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const body = await req.json();

    if (body.passkey !== process.env.BLOG_ADMIN_PASSKEY) {
      return NextResponse.json({ success: false, error: 'Invalid passkey' }, { status: 401 });
    }

    await connectDB();
    const post = await BlogPost.findByIdAndDelete(id);
    if (!post) return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete post' }, { status: 500 });
  }
}
