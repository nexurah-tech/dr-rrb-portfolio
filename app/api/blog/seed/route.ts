import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import BlogPost from '@/lib/models/BlogPost';
import { slugify } from '@/lib/utils';

const samplePosts = [
  {
    title: 'The Future of Interventional Pain Management',
    category: 'Innovation',
    excerpt: 'Exploring how minimally invasive procedures and regenerative medicine are revolutionizing the way we treat chronic pain without major surgery.',
    content: '<h1>The Shift Toward Minimally Invasive Care</h1><p>Chronic pain affects millions worldwide, often leading to decreased quality of life and reliance on medication. However, the field of pain management is undergoing a significant transformation.</p><h2>Regenerative Medicine</h2><p>Treatments like Platelet-Rich Plasma (PRP) and Bone Marrow Aspirate Concentrate (BMAC) are now allowing us to heal damaged tissues rather than just masking the symptoms.</p><blockquote>"Our goal is not just to manage pain, but to restore function and improve long-term outcomes for our patients."</blockquote><p>As we move forward, the integration of advanced imaging and biological therapies will continue to be the cornerstone of effective pain care.</p>',
    date: 'May 10, 2024',
    readTime: '6 min read',
    accentColor: '#0F52BA',
    published: true,
  },
  {
    title: 'Holistic Approaches to Patient Care',
    category: 'Patient Care',
    excerpt: 'Pain is rarely just physical. We discuss why a comprehensive approach involving physical therapy, nutrition, and mental well-being is essential for recovery.',
    content: '<h1>Beyond the Physical Pain</h1><p>When treating chronic pain, we must look at the whole person. Pain is a complex experience influenced by biological, psychological, and social factors.</p><h2>The Multi-Disciplinary Team</h2><p>A successful recovery plan often includes:</p><ul><li>Physical therapy to improve mobility and strength</li><li>Nutritional counseling to reduce inflammation</li><li>Psychological support to manage the emotional impact of chronic pain</li></ul><p>By addressing these various facets, we can provide a more sustainable path to health.</p>',
    date: 'Apr 22, 2024',
    readTime: '5 min read',
    accentColor: '#059669',
    published: true,
  },
  {
    title: 'Understanding Platelet-Rich Plasma (PRP) Therapy',
    category: 'Therapy',
    excerpt: 'A deep dive into how PRP therapy uses your body\'s own healing mechanisms to repair joint damage and reduce inflammation naturally.',
    content: '<h1>What is PRP Therapy?</h1><p>Platelet-Rich Plasma (PRP) therapy is a form of regenerative medicine that harnesses the healing power of your own blood to treat various musculoskeletal conditions.</p><h2>How It Works</h2><ol><li>A small sample of the patient\'s blood is drawn.</li><li>The blood is spun in a centrifuge to concentrate the platelets.</li><li>The resulting plasma is injected into the site of injury under ultrasound guidance.</li></ol><p>The platelets release growth factors that stimulate tissue repair and reduce inflammation, offering a natural alternative to traditional steroid injections.</p>',
    date: 'Mar 15, 2024',
    readTime: '4 min read',
    accentColor: '#7C3AED',
    published: true,
  },
  {
    title: 'Advances in Spinal Cord Stimulation',
    category: 'Research',
    excerpt: 'New clinical trials show promising results for next-generation spinal cord stimulators in treating refractory back and leg pain.',
    content: '<h1>A New Era of Neuromodulation</h1><p>Spinal Cord Stimulation (SCS) has been a standard of care for chronic neuropathic pain for decades. Recent research is now pushing the boundaries of what this technology can achieve.</p><h2>The Latest Findings</h2><p>New waveforms and sub-perception stimulation are allowing patients to experience pain relief without the tingling sensation (paresthesia) associated with older models.</p><p>Clinical trials have demonstrated significant improvements in patient comfort and long-term efficacy, making SCS a viable option for many who previously had limited success with other treatments.</p>',
    date: 'Feb 28, 2024',
    readTime: '7 min read',
    accentColor: '#DC2626',
    published: true,
  }
];

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const key = searchParams.get('key');

    if (key !== process.env.BLOG_ADMIN_PASSKEY) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    
    // Clear and insert
    await BlogPost.deleteMany({});
    const postsToInsert = samplePosts.map(p => ({
      ...p,
      slug: slugify(p.title)
    }));
    await BlogPost.insertMany(postsToInsert);

    return NextResponse.json({ success: true, message: 'Database seeded with sample blogs' });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ error: 'Seed failed' }, { status: 500 });
  }
}
