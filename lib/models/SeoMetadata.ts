import mongoose, { Schema, model, models } from 'mongoose';

export interface ISeoMetadata {
  path: string;
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  structuredData?: string;
  updatedAt?: Date;
  createdAt?: Date;
}

const SeoMetadataSchema = new Schema<ISeoMetadata>(
  {
    path: { type: String, required: true, unique: true, index: true },
    title: { type: String },
    description: { type: String },
    keywords: { type: String },
    canonicalUrl: { type: String },
    robots: { type: String },
    ogTitle: { type: String },
    ogDescription: { type: String },
    ogImage: { type: String },
    twitterCard: { type: String, default: 'summary_large_image' },
    twitterTitle: { type: String },
    twitterDescription: { type: String },
    twitterImage: { type: String },
    structuredData: { type: String },
  },
  { timestamps: true }
);

const SeoMetadata = models.SeoMetadata || model<ISeoMetadata>('SeoMetadata', SeoMetadataSchema);

export default SeoMetadata;
