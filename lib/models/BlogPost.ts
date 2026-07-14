import mongoose, { Schema, model, models } from 'mongoose';

const BlogPostSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    category: { type: String, required: true, default: 'General' },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    date: { type: String, required: true },
    readTime: { type: String, required: true, default: '5 min read' },
    accentColor: { type: String, required: true, default: '#0F52BA' },
    published: { type: Boolean, required: true, default: true },
  },
  { timestamps: true }
);

const BlogPost = models.BlogPost || model('BlogPost', BlogPostSchema);

export default BlogPost;
