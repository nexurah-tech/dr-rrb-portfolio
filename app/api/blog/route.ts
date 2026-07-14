import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import BlogPost from '@/lib/models/BlogPost';
import { slugify } from '@/lib/utils';

// GET posts.
// Public callers get published posts only. Admins (valid passkey header) get all posts, drafts included.
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const isAdmin = req.headers.get('x-blog-passkey') === process.env.BLOG_ADMIN_PASSKEY;
    const filter = isAdmin ? {} : { published: true };
    const posts = await BlogPost.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, posts });
  } catch (error) {
    console.error('GET /api/blog error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch posts' }, { status: 500 });
  }
}

// POST create new post (passkey verified server-side)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { passkey, ...data } = body;

    // Verify passkey server-side
    if (passkey !== process.env.BLOG_ADMIN_PASSKEY) {
      return NextResponse.json({ success: false, error: 'Invalid passkey' }, { status: 401 });
    }

    await connectDB();
    
    // Generate unique slug
    const baseSlug = slugify(data.title);
    let finalSlug = baseSlug;
    let count = 1;
    while (await BlogPost.findOne({ slug: finalSlug })) {
      finalSlug = `${baseSlug}-${count}`;
      count++;
    }
    data.slug = finalSlug;

    const post = await BlogPost.create(data);
    return NextResponse.json({ success: true, post }, { status: 201 });
  } catch (error) {
    console.error('POST /api/blog error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create post' }, { status: 500 });
  }
}
