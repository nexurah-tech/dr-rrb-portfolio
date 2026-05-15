export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string; // rich HTML
  date: string;
  readTime: string;
  accentColor: string;
  published: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'drrrb_blog_posts';

export const DEFAULT_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Interventional Pain Management: Beyond Medication',
    category: 'Innovation',
    excerpt: 'Exploring how minimally invasive procedures are revolutionising the way we treat chronic back and neck pain.',
    content: '<h2>Introduction</h2><p>Minimally invasive procedures are revolutionising the way we treat chronic back and neck pain. As an interventional pain specialist, I have seen firsthand how these advanced techniques can transform patients lives.</p><h2>Advanced Techniques</h2><p>Radiofrequency ablation, spinal cord stimulation, and targeted drug delivery systems represent the cutting edge of pain management today.</p><h2>Future Directions</h2><p>As technology continues to advance, we expect to see even more precise and effective interventional techniques emerge, offering hope to millions of chronic pain sufferers worldwide.</p>',
    date: 'Mar 15, 2024',
    readTime: '5 min read',
    accentColor: '#0F52BA',
    published: true,
    createdAt: '2024-03-15T00:00:00Z',
  },
  {
    id: '2',
    title: 'Understanding Regenerative Medicine: PRP and Growth Factors',
    category: 'Patient Care',
    excerpt: 'Detailed insights into how regenerative therapies help the body heal naturally without extensive surgery.',
    content: '<h2>What is Regenerative Medicine?</h2><p>Regenerative medicine represents a paradigm shift in how we approach healing. By harnessing the body\'s own biological processes, we can achieve outcomes that were previously impossible without invasive surgery.</p><h2>PRP Therapy</h2><p>Platelet-rich plasma (PRP) therapy involves concentrating your own blood platelets and injecting them into areas of injury or degeneration, accelerating natural healing processes.</p>',
    date: 'May 28, 2024',
    readTime: '7 min read',
    accentColor: '#059669',
    published: true,
    createdAt: '2024-05-28T00:00:00Z',
  },
  {
    id: '3',
    title: 'Holistic Approaches to Chronic Pain Management',
    category: 'Therapy',
    excerpt: 'Combining clinical expertise with lifestyle adjustments to achieve long-term relief and improved mobility.',
    content: '<h2>Beyond Medication</h2><p>Chronic pain management requires a comprehensive approach that addresses not just the physical symptoms, but also the psychological and lifestyle factors that influence pain perception.</p><h2>Integrated Care</h2><p>By combining interventional techniques with physical therapy, mindfulness practices, and lifestyle modification, we can achieve sustained pain relief and improved quality of life.</p>',
    date: 'Jan 12, 2025',
    readTime: '4 min read',
    accentColor: '#7C3AED',
    published: true,
    createdAt: '2025-01-12T00:00:00Z',
  },
];

export function getAllPosts(): BlogPost[] {
  if (typeof window === 'undefined') return DEFAULT_POSTS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_POSTS));
      return DEFAULT_POSTS;
    }
    return JSON.parse(stored) as BlogPost[];
  } catch {
    return DEFAULT_POSTS;
  }
}

export function saveAllPosts(posts: BlogPost[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function addPost(data: Omit<BlogPost, 'id' | 'createdAt'>): BlogPost {
  const posts = getAllPosts();
  const newPost: BlogPost = {
    ...data,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  posts.unshift(newPost);
  saveAllPosts(posts);
  return newPost;
}

export function updatePost(id: string, data: Partial<BlogPost>): void {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx !== -1) {
    posts[idx] = { ...posts[idx], ...data };
    saveAllPosts(posts);
  }
}

export function deletePost(id: string): void {
  const posts = getAllPosts().filter((p) => p.id !== id);
  saveAllPosts(posts);
}
