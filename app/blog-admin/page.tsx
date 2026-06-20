'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock, Plus, Edit3, Trash2, Eye, EyeOff,
  Save, LogOut, FileText, CheckCircle, AlertTriangle, ArrowLeft, Loader2,
  Calendar, Clock, Layout, Settings, ChevronDown
} from 'lucide-react';

const RichTextEditor = dynamic(() => import('@/components/blog/RichTextEditor'), { ssr: false });

const CATEGORIES = ['Innovation', 'Patient Care', 'Therapy', 'Research', 'Lifestyle', 'News'];
const ACCENT_COLORS = ['#0F52BA', '#059669', '#7C3AED', '#DC2626', '#D97706', '#0891B2', '#DB2777'];
const BLANK_FORM = {
  title: '', category: 'Innovation', excerpt: '', content: '',
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: '5 min read', accentColor: '#0F52BA', published: true,
};

type View = 'lock' | 'dashboard' | 'editor';

interface BlogPost {
  _id: string; title: string; category: string; excerpt: string;
  content: string; date: string; readTime: string; accentColor: string; published: boolean;
}

function PasskeyModal({ label, onConfirm, onCancel }: { label: string; onConfirm: (k: string) => void; onCancel: () => void }) {
  const [val, setVal] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const check = async () => {
    if (!val) return;
    setLoading(true);
    const res = await fetch('/api/blog/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ passkey: val }) });
    const data = await res.json();
    setLoading(false);
    if (data.success) onConfirm(val);
    else { setErr('Incorrect passkey.'); setVal(''); }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-950/70 backdrop-blur-md p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white border border-slate-200 rounded-3xl p-8 w-full max-w-sm shadow-[0_30px_60px_rgba(0,0,0,0.2)]"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center shadow-inner">
            <Lock className="w-6 h-6 text-brand-600" />
          </div>
          <div>
            <p className="text-brand-950 font-black text-sm uppercase tracking-wider">Security Check</p>
            <p className="text-slate-500 text-xs font-medium">{label}</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <input type="password" autoFocus value={val}
              onChange={e => { setVal(e.target.value); setErr(''); }}
              onKeyDown={e => e.key === 'Enter' && check()}
              placeholder="Enter passkey"
              className={`w-full border ${err ? 'border-red-400 bg-red-50/30' : 'border-slate-200 bg-slate-50/50'} rounded-2xl px-5 py-4 text-brand-950 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all`} />
            {err && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-500 text-[11px] mt-2 font-bold flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5" />{err}</motion.p>}
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={onCancel} className="flex-1 py-3.5 rounded-2xl border border-slate-200 text-slate-500 text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95">Cancel</button>
            <button onClick={check} disabled={loading} className="flex-1 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 disabled:opacity-60 active:scale-95">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Confirm'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Toast({ msg, type }: { msg: string; type: 'success' | 'error' }) {
  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
      className={`fixed top-6 right-4 left-4 sm:left-auto sm:right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl border ${type === 'success' ? 'bg-white border-emerald-100' : 'bg-white border-red-100'}`}
    >
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${type === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
        {type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
      </div>
      <p className="text-slate-800 text-sm font-bold">{msg}</p>
    </motion.div>
  );
}

export default function BlogAdminPage() {
  const [view, setView] = useState<View>('lock');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [form, setForm] = useState({ ...BLANK_FORM });
  const [preview, setPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<{ show: boolean; label: string; cb: (k: string) => void }>({ show: false, label: '', cb: () => {} });
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [passkey, setPasskey] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [categoryOther, setCategoryOther] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);
  const sessionKeyRef = useRef('');

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type }); setTimeout(() => setToast(null), 3500);
  };
  const askPasskey = (label: string, cb: (k: string) => void) => setModal({ show: true, label, cb });

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/blog', { headers: { 'x-blog-passkey': sessionKeyRef.current }, cache: 'no-store' });
      const data = await res.json();
      if (data.success) setPosts(data.posts);
    } catch { showToast('Failed to load posts', 'error'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { if (view === 'dashboard') fetchPosts(); }, [view, fetchPosts]);

  const handleLogin = async () => {
    if (!passkey) return; setLoginLoading(true);
    const res = await fetch('/api/blog/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ passkey }) });
    const data = await res.json(); setLoginLoading(false);
    if (data.success) { sessionKeyRef.current = passkey; setView('dashboard'); setLoginErr(''); setPasskey(''); }
    else { setLoginErr('Incorrect passkey. Try again.'); setPasskey(''); }
  };

  const openEditor = (post?: BlogPost) => {
    if (post) { setEditingPost(post); setForm({ title: post.title, category: post.category, excerpt: post.excerpt, content: post.content, date: post.date, readTime: post.readTime, accentColor: post.accentColor, published: post.published }); setCategoryOther(!!post.category && !CATEGORIES.includes(post.category)); }
    else { setEditingPost(null); setForm({ ...BLANK_FORM }); setCategoryOther(false); }
    setPreview(false); setView('editor');
  };

  const handleSave = (asDraft = false) => {
    if (!form.title.trim() || !form.excerpt.trim() || !form.content.trim()) { showToast('Title, excerpt and content are required.', 'error'); return; }
    const published = asDraft ? false : form.published;
    const action = asDraft ? 'Save as draft' : editingPost ? `Update "${form.title}"` : 'Publish new post';
    askPasskey(action, async (key) => {
      setLoading(true);
      try {
        const url = editingPost ? `/api/blog/${editingPost._id}` : '/api/blog';
        const res = await fetch(url, { method: editingPost ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, published, passkey: key }) });
        const data = await res.json();
        if (data.success) { showToast(asDraft ? 'Saved to drafts.' : editingPost ? 'Post updated!' : 'Post published!'); setView('dashboard'); }
        else showToast(data.error || 'Operation failed', 'error');
      } catch { showToast('Network error.', 'error'); }
      finally { setLoading(false); }
    });
  };

  const togglePublished = async (post: BlogPost) => {
    const next = !post.published;
    // Optimistic update for snappy UX; revert on failure.
    setPosts(ps => ps.map(p => (p._id === post._id ? { ...p, published: next } : p)));
    try {
      const res = await fetch(`/api/blog/${post._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: next, passkey: sessionKeyRef.current }),
      });
      const data = await res.json();
      if (data.success) showToast(next ? 'Post published.' : 'Moved to drafts.');
      else { setPosts(ps => ps.map(p => (p._id === post._id ? { ...p, published: post.published } : p))); showToast(data.error || 'Update failed', 'error'); }
    } catch {
      setPosts(ps => ps.map(p => (p._id === post._id ? { ...p, published: post.published } : p)));
      showToast('Network error.', 'error');
    }
  };

  const handleDelete = (post: BlogPost) => {
    askPasskey(`Delete "${post.title}"`, async (key) => {
      setLoading(true);
      try {
        const res = await fetch(`/api/blog/${post._id}`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ passkey: key }) });
        const data = await res.json();
        if (data.success) { showToast('Post deleted.'); fetchPosts(); }
        else showToast(data.error || 'Delete failed', 'error');
      } catch { showToast('Network error.', 'error'); }
      finally { setLoading(false); }
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans selection:bg-brand-100 selection:text-brand-700">
      <AnimatePresence mode="wait">
        {toast && <Toast key="toast" msg={toast.msg} type={toast.type} />}
        {modal.show && (
          <PasskeyModal 
            key="modal"
            label={modal.label} 
            onConfirm={(k) => { modal.cb(k); setModal({ ...modal, show: false }); }} 
            onCancel={() => setModal({ ...modal, show: false })} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* ─── LOCK VIEW ─── */}
        {view === 'lock' && (
          <motion.div 
            key="lock"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-50 via-slate-50 to-slate-100"
          >
            <div className="w-full max-w-md">
              <div className="text-center mb-10">
                <div className="w-16 h-16 rounded-3xl bg-white border border-slate-100 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-brand-500/10">
                  <Lock className="w-8 h-8 text-brand-600" />
                </div>
                <h1 className="text-4xl font-black text-brand-950 mb-2 tracking-tight">Admin <span className="text-brand-600 underline decoration-brand-100 underline-offset-8">Portal</span></h1>
                <p className="text-slate-500 text-sm font-medium">Secure content management for Dr. RRB</p>
              </div>
              <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-2xl shadow-slate-200/50">
                <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Verification Required</label>
                <div className="relative group">
                  <input type="password" autoFocus value={passkey}
                    onChange={e => { setPasskey(e.target.value); setLoginErr(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    placeholder="Enter admin passkey"
                    className={`w-full border-2 ${loginErr ? 'border-red-100 bg-red-50/20' : 'border-slate-50 bg-slate-50/50 group-hover:bg-white'} rounded-2xl px-6 py-4 text-brand-950 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-sm font-medium`} />
                </div>
                {loginErr && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-500 text-[11px] mt-3 font-bold flex items-center gap-2"><AlertTriangle className="w-4 h-4" />{loginErr}</motion.p>}
                <button onClick={handleLogin} disabled={loginLoading || !passkey}
                  className="w-full mt-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-950 text-white font-black text-[11px] uppercase tracking-[0.2em] transition-all disabled:opacity-40 flex items-center justify-center gap-3 shadow-xl shadow-brand-600/20 active:scale-[0.98]">
                  {loginLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Layout className="w-4 h-4" /> Initialize Access</>}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ─── DASHBOARD VIEW ─── */}
        {view === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="min-h-screen"
          >
            <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 sm:px-8 py-4 sm:py-4 shadow-sm">
              <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-600/20">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-brand-950 font-black text-xl tracking-tight">Editorial <span className="text-brand-600">Suite</span></h1>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{loading ? 'Synchronizing…' : `${posts.length} insight${posts.length !== 1 ? 's' : ''} · ${posts.filter(p => p.published).length} live · ${posts.filter(p => !p.published).length} draft`}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 ml-auto sm:ml-0">
                  <button onClick={() => openEditor()}
                    className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-950 text-white text-[11px] font-black uppercase tracking-widest transition-all shadow-xl shadow-brand-600/10 active:scale-95">
                    <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Create Post</span>
                  </button>
                  <button onClick={() => { sessionKeyRef.current = ''; setView('lock'); setPasskey(''); }}
                    className="w-12 h-12 rounded-2xl border-2 border-slate-50 bg-white flex items-center justify-center hover:bg-slate-50 hover:border-slate-100 transition-all text-slate-400 hover:text-slate-600 shadow-sm" title="Logout">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
              {!loading && posts.length > 0 && (
                <div className="flex items-center gap-2 mb-8">
                  {([
                    { key: 'all', label: 'All', count: posts.length },
                    { key: 'published', label: 'Live', count: posts.filter(p => p.published).length },
                    { key: 'draft', label: 'Drafts', count: posts.filter(p => !p.published).length },
                  ] as const).map(t => (
                    <button key={t.key} onClick={() => setStatusFilter(t.key)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        statusFilter === t.key ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20' : 'bg-white text-slate-400 border border-slate-100 hover:text-brand-600'
                      }`}>
                      {t.label}
                      <span className={`px-1.5 py-0.5 rounded-md text-[9px] ${statusFilter === t.key ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>{t.count}</span>
                    </button>
                  ))}
                </div>
              )}
              {(() => {
                const visiblePosts = posts.filter(p =>
                  statusFilter === 'all' ? true : statusFilter === 'published' ? p.published : !p.published
                );
                return loading ? (
                <div className="flex flex-col items-center justify-center py-32 text-slate-300">
                  <Loader2 className="w-12 h-12 animate-spin mb-4 text-brand-200" />
                  <p className="text-xs font-black uppercase tracking-[0.3em]">Loading Workspace</p>
                </div>
              ) : posts.length === 0 ? (
                <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
                    <FileText className="w-10 h-10 text-slate-300" />
                  </div>
                  <p className="text-2xl font-black text-brand-950 mb-2">No Content Found</p>
                  <p className="text-slate-400 text-sm mb-10 max-w-xs mx-auto">Start by crafting your first medical insight or case study.</p>
                  <button onClick={() => openEditor()} className="px-10 py-4.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-[11px] font-black uppercase tracking-widest transition-all shadow-xl shadow-brand-600/10 active:scale-95">Begin Writing</button>
                </div>
              ) : visiblePosts.length === 0 ? (
                <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-8 h-8 text-slate-300" />
                  </div>
                  <p className="text-lg font-black text-brand-950 mb-1">No {statusFilter === 'draft' ? 'drafts' : statusFilter === 'published' ? 'live posts' : 'posts'} here</p>
                  <p className="text-slate-400 text-sm">{statusFilter === 'draft' ? 'Posts saved as drafts will appear here.' : 'Try a different filter.'}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {visiblePosts.map((post, i) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      key={post._id} 
                      className="group bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-[0_40px_80px_rgba(15,82,186,0.08)] hover:-translate-y-2 transition-all duration-500 relative flex flex-col"
                    >
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 rounded-b-full overflow-hidden">
                        <div className="w-full h-full" style={{ background: post.accentColor }} />
                      </div>

                      <div className="flex items-start justify-between gap-4 mb-6">
                        <span className="inline-block px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest"
                          style={{ background: post.accentColor + '15', color: post.accentColor }}>
                          {post.category}
                        </span>
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[9px] font-bold ${post.published ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                          <div className={`w-1 h-1 rounded-full ${post.published ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          {post.published ? 'Live' : 'Draft'}
                        </div>
                      </div>

                      <h3 className="text-brand-950 font-black text-lg leading-snug mb-3 line-clamp-2 group-hover:text-brand-600 transition-colors">{post.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 mb-8 flex-grow">{post.excerpt}</p>
                      
                      <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                        <div className="flex flex-col">
                          <span className="text-brand-950 text-[10px] font-black uppercase tracking-widest">{post.date}</span>
                          <span className="text-slate-400 text-[10px] font-medium">{post.readTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => togglePublished(post)}
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm ${post.published ? 'bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white'}`}
                            title={post.published ? 'Move to Drafts' : 'Publish'}>
                            {post.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                          <button onClick={() => openEditor(post)}
                            className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-brand-600 hover:text-white transition-all shadow-sm" title="Edit Article">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(post)}
                            className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-red-600 hover:text-white transition-all shadow-sm" title="Delete Article">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              );
              })()}
            </main>
          </motion.div>
        )}

        {/* ─── EDITOR VIEW ─── */}
        {view === 'editor' && (
          <motion.div 
            key="editor"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="min-h-screen bg-white"
          >
            <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button onClick={() => setView('dashboard')} className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-white hover:shadow-md transition-all group">
                  <ArrowLeft className="w-5 h-5 text-slate-500 group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <div className="hidden sm:block">
                  <p className="text-brand-950 font-black text-sm uppercase tracking-widest">{editingPost ? 'Update Entry' : 'New Publication'}</p>
                  <p className="text-slate-400 text-xs truncate max-w-[200px] font-medium">{editingPost ? editingPost.title : 'Drafting new insight…'}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-4">
                <button onClick={() => setPreview(!preview)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${preview ? 'bg-brand-600 border-brand-600 text-white shadow-lg shadow-brand-600/20' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}>
                  {preview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />} {preview ? 'Edit' : 'Preview'}
                </button>
                <button onClick={() => handleSave(true)} disabled={loading}
                  className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border-2 border-amber-100 text-amber-600 hover:bg-amber-50 hover:border-amber-200 text-[10px] font-black uppercase tracking-widest transition-all disabled:opacity-40 shadow-sm active:scale-95" title="Save without publishing">
                  <FileText className="w-4 h-4" />
                  <span className="hidden sm:inline">Save Draft</span>
                </button>
                <button onClick={() => handleSave(false)} disabled={loading}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-950 text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all disabled:opacity-40 shadow-xl shadow-brand-600/10 active:scale-95">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {editingPost ? 'Update' : 'Publish'}
                </button>
              </div>
            </header>

            <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
              <AnimatePresence mode="wait">
                {preview ? (
                  <motion.div 
                    key="preview-content"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                    className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-2xl shadow-slate-200/50"
                  >
                    <div className="h-2" style={{ background: form.accentColor }} />
                    <div className="p-8 sm:p-20">
                      <span className="inline-block px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] mb-6"
                        style={{ background: form.accentColor + '15', color: form.accentColor }}>
                        {form.category}
                      </span>
                      <h1 className="text-4xl sm:text-6xl font-black text-brand-950 mb-6 leading-[1.1] tracking-tight">{form.title || 'Untitled Perspective'}</h1>
                      <p className="text-slate-500 text-lg sm:text-xl mb-10 leading-relaxed border-l-4 pl-6 italic" style={{ borderColor: form.accentColor }}>{form.excerpt}</p>
                      <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-12 pb-8 border-b border-slate-50">
                        <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {form.date}</span>
                        <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {form.readTime}</span>
                      </div>
                      <div className="article-preview prose prose-slate max-w-none text-slate-700 leading-relaxed text-base sm:text-lg"
                        dangerouslySetInnerHTML={{ __html: form.content }} />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="edit-form"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    {/* Basic Info Section */}
                    <div className="bg-[#f8fafc] border border-slate-100 rounded-[2.5rem] p-8 sm:p-12 space-y-8">
                      <div className="flex items-center gap-3 mb-4">
                        <Layout className="w-5 h-5 text-brand-600" />
                        <h2 className="text-brand-950 font-black text-sm uppercase tracking-widest">Metadata & Context</h2>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-8">
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 ml-1">Article Title *</label>
                          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                            placeholder="What is the focus of this insight?"
                            className="w-full bg-white border-2 border-white rounded-2xl px-6 py-4 text-brand-950 placeholder-slate-300 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 transition-all text-sm font-bold shadow-sm" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                          <div ref={categoryRef} className="relative">
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 ml-1">Focus Area</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={form.category}
                                onChange={e => setForm({ ...form, category: e.target.value })}
                                onFocus={() => setCategoryOpen(true)}
                                placeholder="Select or type a category…"
                                className="w-full bg-white border-2 border-white rounded-2xl px-6 py-4 pr-12 text-brand-950 placeholder-slate-300 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 transition-all text-sm font-bold shadow-sm"
                              />
                              <button
                                type="button"
                                onClick={() => setCategoryOpen(o => !o)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-600 transition-colors"
                              >
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${categoryOpen ? 'rotate-180' : ''}`} />
                              </button>
                            </div>
                            <AnimatePresence>
                              {categoryOpen && (
                                <motion.ul
                                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                                  transition={{ duration: 0.15 }}
                                  className="absolute z-50 mt-2 w-full bg-white border border-slate-100 rounded-2xl shadow-2xl shadow-slate-200/60 overflow-hidden"
                                >
                                  {CATEGORIES.map(c => (
                                    <li key={c}>
                                      <button
                                        type="button"
                                        onClick={() => { setForm({ ...form, category: c }); setCategoryOther(false); setCategoryOpen(false); }}
                                        className={`w-full text-left px-5 py-3 text-sm font-bold transition-colors ${
                                          form.category === c && !categoryOther
                                            ? 'bg-brand-50 text-brand-600'
                                            : 'text-brand-950 hover:bg-slate-50 hover:text-brand-600'
                                        }`}
                                      >
                                        {c}
                                      </button>
                                    </li>
                                  ))}
                                  <li className="border-t border-slate-50">
                                    <button
                                      type="button"
                                      onClick={() => { setCategoryOther(true); setForm({ ...form, category: '' }); setCategoryOpen(false); }}
                                      className={`w-full text-left px-5 py-3 text-sm font-bold transition-colors ${
                                        categoryOther
                                          ? 'bg-brand-50 text-brand-600'
                                          : 'text-brand-950 hover:bg-slate-50 hover:text-brand-600'
                                      }`}
                                    >
                                      Others
                                    </button>
                                  </li>
                                  {!categoryOther && form.category && !CATEGORIES.includes(form.category) && (
                                    <li className="border-t border-slate-50">
                                      <button
                                        type="button"
                                        onClick={() => setCategoryOpen(false)}
                                        className="w-full text-left px-5 py-3 text-sm font-bold text-brand-600 bg-brand-50/40 flex items-center gap-2"
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                        Use &ldquo;{form.category}&rdquo;
                                      </button>
                                    </li>
                                  )}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                            {categoryOther && (
                              <input
                                type="text"
                                autoFocus
                                value={form.category}
                                onChange={e => setForm({ ...form, category: e.target.value })}
                                placeholder="Enter focus area…"
                                className="w-full mt-2 bg-white border-2 border-white rounded-2xl px-6 py-4 text-brand-950 placeholder-slate-300 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 transition-all text-sm font-bold shadow-sm"
                              />
                            )}
                          </div>
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 ml-1">Publication Date</label>
                            <input value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                              className="w-full bg-white border-2 border-white rounded-2xl px-6 py-4 text-brand-950 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 transition-all text-sm font-bold shadow-sm" />
                          </div>
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 ml-1">Read Duration</label>
                            <input value={form.readTime} onChange={e => setForm({ ...form, readTime: e.target.value })}
                              placeholder="e.g. 5 min read"
                              className="w-full bg-white border-2 border-white rounded-2xl px-6 py-4 text-brand-950 placeholder-slate-300 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 transition-all text-sm font-bold shadow-sm" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 ml-1">Executive Summary *</label>
                          <textarea value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })}
                            rows={3} placeholder="Provide a compelling brief for the index page…"
                            className="w-full bg-white border-2 border-white rounded-2xl px-6 py-4 text-brand-950 placeholder-slate-300 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 transition-all text-sm font-medium resize-none shadow-sm" />
                        </div>

                        <div className="flex flex-wrap items-end gap-10">
                          <div className="flex-grow max-w-md">
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 ml-1">Thematic Accent</label>
                            <div className="flex items-center gap-3 flex-wrap bg-white p-4 rounded-2xl shadow-sm border border-slate-50">
                              {ACCENT_COLORS.map(c => (
                                <button key={c} type="button" onClick={() => setForm({ ...form, accentColor: c })}
                                  className={`w-8 h-8 rounded-full border-4 transition-all ${form.accentColor === c ? 'border-brand-100 ring-2 ring-brand-500 scale-110' : 'border-transparent opacity-80 hover:opacity-100 hover:scale-105'}`}
                                  style={{ background: c }} />
                              ))}
                              <div className="w-px h-6 bg-slate-100 mx-1" />
                              <label className="w-8 h-8 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center cursor-pointer hover:border-slate-400 hover:bg-slate-50 transition-all">
                                <Plus className="w-4 h-4 text-slate-400" />
                                <input type="color" value={form.accentColor} onChange={e => setForm({ ...form, accentColor: e.target.value })} className="absolute opacity-0 w-0 h-0" />
                              </label>
                            </div>
                          </div>
                          <div className="pb-1">
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3 ml-1">Visibility</label>
                            <button type="button" onClick={() => setForm({ ...form, published: !form.published })}
                              className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 transition-all flex items-center gap-3 ${form.published ? 'bg-emerald-50 border-emerald-100 text-emerald-700 shadow-lg shadow-emerald-500/5' : 'bg-amber-50 border-amber-100 text-amber-700 shadow-lg shadow-amber-500/5'}`}>
                              <div className={`w-2 h-2 rounded-full ${form.published ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                              {form.published ? 'Published' : 'Draft Mode'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="bg-white border-2 border-slate-50 rounded-[3rem] p-8 sm:p-12 shadow-xl shadow-slate-200/20">
                      <div className="flex items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-3">
                          <Edit3 className="w-5 h-5 text-brand-600" />
                          <h2 className="text-brand-950 font-black text-sm uppercase tracking-widest">Article Body</h2>
                        </div>
                        <div className="px-4 py-1.5 rounded-lg bg-slate-50 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                          HTML Supported
                        </div>
                      </div>
                      <div className="min-h-[400px] rounded-2xl overflow-hidden border border-slate-100">
                        <RichTextEditor value={form.content} onChange={html => setForm({ ...form, content: html })} minHeight="450px" getPasskey={() => sessionKeyRef.current} onError={msg => showToast(msg, 'error')} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .article-preview h1 { font-size:2.5rem;font-weight:900;margin:2rem 0 1rem;color:#0a2850;line-height:1.1;letter-spacing:-0.02em; }
        .article-preview h2 { font-size:1.75rem;font-weight:800;margin:1.8rem 0 0.8rem;color:#0a2850;line-height:1.2; }
        .article-preview h3 { font-size:1.4rem;font-weight:700;margin:1.5rem 0 0.7rem;color:#0a2850; }
        .article-preview p { margin:1rem 0;font-size:1.1rem;line-height:1.7;color:#334155; }
        .article-preview ul { list-style:disc;padding-left:1.5rem;margin:1.2rem 0; }
        .article-preview ol { list-style:decimal;padding-left:1.5rem;margin:1.2rem 0; }
        .article-preview blockquote { border-left:4px solid #0F52BA;padding-left:1.5rem;color:#475569;font-style:italic;margin:2rem 0;font-size:1.2rem;background:#f8fafc;padding-top:1.5rem;padding-bottom:1.5rem;border-radius:0 1rem 1rem 0; }
        .article-preview strong { color:#0a2850;font-weight:800; }
        .article-preview img { max-width:100%;height:auto;border-radius:1rem;margin:2rem 0; }
        .article-preview a { color:#0F52BA;text-decoration:underline; }
      `}</style>
    </div>
  );
}
