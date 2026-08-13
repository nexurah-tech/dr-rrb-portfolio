'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Mail, 
  Phone, 
  Calendar as CalendarIcon, 
  User,
  LogOut,
  Loader2,
  RefreshCcw,
  Search,
  Globe,
  Plus,
  Edit3,
  Trash2,
  Save,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface AppointmentType {
  _id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

interface SeoRecord {
  _id?: string;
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
  updatedAt?: string;
}

const EMPTY_SEO: SeoRecord = {
  path: '',
  title: '',
  description: '',
  keywords: '',
  canonicalUrl: '',
  robots: 'index, follow',
  ogTitle: '',
  ogDescription: '',
  ogImage: '',
  twitterCard: 'summary_large_image',
  twitterTitle: '',
  twitterDescription: '',
  twitterImage: '',
  structuredData: '',
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'appointments' | 'seo'>('appointments');
  const [appointments, setAppointments] = useState<AppointmentType[]>([]);
  const [seoRecords, setSeoRecords] = useState<SeoRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [seoSearchQuery, setSeoSearchQuery] = useState('');

  // SEO Modal state
  const [isSeoModalOpen, setIsSeoModalOpen] = useState(false);
  const [seoFormData, setSeoFormData] = useState<SeoRecord>(EMPTY_SEO);
  const [isSavingSeo, setIsSavingSeo] = useState(false);

  const router = useRouter();

  const fetchAppointments = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/appointments');
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
      } else if (response.status === 401) {
        router.push('/admin');
      } else {
        toast.error('Failed to fetch appointments');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  const fetchSeoRecords = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/seo');
      if (response.ok) {
        const data = await response.json();
        setSeoRecords(data);
      } else {
        toast.error('Failed to fetch SEO records');
      }
    } catch (error) {
      toast.error('Failed to fetch SEO data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'appointments') {
      fetchAppointments();
    } else {
      fetchSeoRecords();
    }
  }, [activeTab, fetchAppointments, fetchSeoRecords]);

  const handleStatusUpdate = async (id: string, status: 'accepted' | 'rejected') => {
    setIsActionLoading(id);
    try {
      const response = await fetch(`/api/admin/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        toast.success(`Appointment ${status} successfully`);
        fetchAppointments();
      } else {
        toast.error('Failed to update status');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setIsActionLoading(null);
    }
  };

  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoFormData.path.trim()) {
      toast.error('Path is required (e.g., / or /locations/tambaram)');
      return;
    }

    setIsSavingSeo(true);
    try {
      const response = await fetch('/api/admin/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seoFormData),
      });

      if (response.ok) {
        toast.success('SEO metadata saved and page cache revalidated!');
        setIsSeoModalOpen(false);
        setSeoFormData(EMPTY_SEO);
        fetchSeoRecords();
      } else {
        const data = await response.json();
        toast.error(data.message || 'Failed to save SEO metadata');
      }
    } catch (error) {
      toast.error('An error occurred saving SEO metadata');
    } finally {
      setIsSavingSeo(false);
    }
  };

  const handleDeleteSeo = async (path: string) => {
    if (!confirm(`Are you sure you want to delete custom SEO for "${path}"?`)) return;

    try {
      const response = await fetch(`/api/admin/seo?path=${encodeURIComponent(path)}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast.success(`Deleted custom SEO for ${path}`);
        fetchSeoRecords();
      } else {
        toast.error('Failed to delete SEO metadata');
      }
    } catch (error) {
      toast.error('An error occurred deleting SEO record');
    }
  };

  const openEditSeo = (record: SeoRecord) => {
    setSeoFormData(record);
    setIsSeoModalOpen(true);
  };

  const openNewSeo = () => {
    setSeoFormData(EMPTY_SEO);
    setIsSeoModalOpen(true);
  };

  const handleLogout = async () => {
    document.cookie = "admin_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push('/admin');
  };

  const filteredAppointments = appointments.filter(apt => 
    apt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.phone.includes(searchQuery)
  );

  const filteredSeoRecords = seoRecords.filter(rec =>
    rec.path.toLowerCase().includes(seoSearchQuery.toLowerCase()) ||
    (rec.title && rec.title.toLowerCase().includes(seoSearchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 font-jakarta">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#0F52BA] p-2 text-white">
              <User className="size-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Admin Portal</h1>
              <p className="text-xs text-slate-500">Manage appointments & SEO metadata</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              className="rounded-full hidden sm:flex"
              onClick={activeTab === 'appointments' ? fetchAppointments : fetchSeoRecords}
            >
              <RefreshCcw className="mr-2 size-4" />
              Refresh
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 size-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'appointments'
                ? 'bg-[#0F52BA] text-white shadow-md shadow-blue-500/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <CalendarIcon className="size-4" />
            Appointments
            <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {appointments.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('seo')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'seo'
                ? 'bg-[#0F52BA] text-white shadow-md shadow-blue-500/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Globe className="size-4" />
            SEO Management
            <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {seoRecords.length}
            </span>
          </button>
        </div>

        {/* Appointments Tab Content */}
        {activeTab === 'appointments' && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">Pending</p>
                <div className="mt-2 flex items-baseline justify-between">
                  <h3 className="text-3xl font-bold text-slate-900">
                    {appointments.filter(a => a.status === 'pending').length}
                  </h3>
                  <Clock className="size-5 text-amber-500" />
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">Accepted</p>
                <div className="mt-2 flex items-baseline justify-between">
                  <h3 className="text-3xl font-bold text-slate-900">
                    {appointments.filter(a => a.status === 'accepted').length}
                  </h3>
                  <CheckCircle className="size-5 text-green-500" />
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">Total Requests</p>
                <div className="mt-2 flex items-baseline justify-between">
                  <h3 className="text-3xl font-bold text-slate-900">{appointments.length}</h3>
                  <CalendarIcon className="size-5 text-blue-500" />
                </div>
              </div>
            </div>

            {/* Appointments List */}
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden text-black">
              <div className="border-b border-slate-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-slate-900">Appointments List</h2>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-2.5 size-4 text-slate-400" />
                  <Input 
                    placeholder="Search patients..." 
                    className="pl-10 rounded-full h-9 text-sm"
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                {isLoading ? (
                  <div className="flex h-64 flex-col items-center justify-center space-y-4">
                    <Loader2 className="size-8 animate-spin text-[#0F52BA]" />
                    <p className="text-sm text-slate-500">Loading appointments...</p>
                  </div>
                ) : filteredAppointments.length === 0 ? (
                  <div className="flex h-64 flex-col items-center justify-center text-center">
                    <p className="text-slate-500">No appointments found</p>
                  </div>
                ) : (
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <th className="px-6 py-4 text-left">Patient</th>
                        <th className="px-6 py-4 text-left">Date & Time</th>
                        <th className="px-6 py-4 text-center">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAppointments.map((apt) => (
                        <tr key={apt._id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-900">{apt.name}</span>
                              <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                                <span className="flex items-center gap-1"><Mail className="size-3" /> {apt.email}</span>
                                <span className="flex items-center gap-1"><Phone className="size-3" /> {apt.phone}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col text-sm">
                              <span className="font-medium text-slate-700">{apt.date}</span>
                              <span className="text-slate-500">{apt.time}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold
                              ${apt.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                                apt.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                                'bg-red-100 text-red-700'}`}
                            >
                              {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {apt.status === 'pending' && (
                                <>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-8 rounded-lg border-green-200 text-green-600 hover:bg-green-50 hover:text-green-700"
                                    onClick={() => handleStatusUpdate(apt._id, 'accepted')}
                                    disabled={isActionLoading === apt._id}
                                  >
                                    {isActionLoading === apt._id ? (
                                      <Loader2 className="size-3 animate-spin" />
                                    ) : (
                                      <>
                                        <CheckCircle className="mr-1.5 size-3.5" />
                                        Accept
                                      </>
                                    )}
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-8 rounded-lg border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                                    onClick={() => handleStatusUpdate(apt._id, 'rejected')}
                                    disabled={isActionLoading === apt._id}
                                  >
                                    {isActionLoading === apt._id ? (
                                      <Loader2 className="size-3 animate-spin" />
                                    ) : (
                                      <>
                                        <XCircle className="mr-1.5 size-3.5" />
                                        Reject
                                      </>
                                    )}
                                  </Button>
                                </>
                              )}
                              {apt.status !== 'pending' && (
                                <span className="text-xs text-slate-400 italic">Action taken</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </>
        )}

        {/* SEO Tab Content */}
        {activeTab === 'seo' && (
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden text-black">
            <div className="border-b border-slate-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Custom SEO Metadata Overrides</h2>
                <p className="text-xs text-slate-500">Manage page titles, descriptions, canonical URLs, and social meta tags live.</p>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-2.5 size-4 text-slate-400" />
                  <Input 
                    placeholder="Search path or title..." 
                    className="pl-10 rounded-full h-9 text-sm"
                    value={seoSearchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSeoSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  onClick={openNewSeo}
                  className="rounded-full bg-[#0F52BA] text-white hover:bg-blue-700 h-9 px-4 shrink-0"
                >
                  <Plus className="mr-1.5 size-4" />
                  Add Page SEO
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              {isLoading ? (
                <div className="flex h-64 flex-col items-center justify-center space-y-4">
                  <Loader2 className="size-8 animate-spin text-[#0F52BA]" />
                  <p className="text-sm text-slate-500">Loading SEO metadata records...</p>
                </div>
              ) : filteredSeoRecords.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center text-center p-6">
                  <Globe className="size-12 text-slate-300 mb-3" />
                  <p className="text-slate-700 font-bold">No Custom SEO Overrides Yet</p>
                  <p className="text-xs text-slate-400 mt-1 max-w-md">
                    All pages are currently using automatic code defaults. Click "Add Page SEO" to create custom metadata for any URL path (e.g. /, /locations/tambaram).
                  </p>
                  <Button
                    onClick={openNewSeo}
                    variant="outline"
                    className="mt-4 rounded-full border-[#0F52BA] text-[#0F52BA]"
                  >
                    <Plus className="mr-1.5 size-4" />
                    Create First Override
                  </Button>
                </div>
              ) : (
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4">URL Path</th>
                      <th className="px-6 py-4">Page Title</th>
                      <th className="px-6 py-4">Meta Description</th>
                      <th className="px-6 py-4 text-center">Robots</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSeoRecords.map((rec) => (
                      <tr key={rec.path} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900 text-sm">
                          <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-blue-700 font-mono text-xs">
                            {rec.path}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-800 max-w-xs truncate">
                          {rec.title || <span className="text-slate-400 italic">Default</span>}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-600 max-w-md truncate">
                          {rec.description || <span className="text-slate-400 italic">Default</span>}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                            {rec.robots || 'index, follow'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 rounded-full hover:bg-slate-100"
                              onClick={() => openEditSeo(rec)}
                              title="Edit SEO"
                            >
                              <Edit3 className="size-4 text-slate-600" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 rounded-full hover:bg-red-50 hover:text-red-600"
                              onClick={() => handleDeleteSeo(rec.path)}
                              title="Delete Override"
                            >
                              <Trash2 className="size-4 text-red-500" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </main>

      {/* SEO Modal */}
      {isSeoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 text-slate-900 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {seoFormData._id ? 'Edit Page SEO Metadata' : 'Add Custom Page SEO'}
                </h3>
                <p className="text-xs text-slate-500">
                  Updates take effect immediately on the live website without requiring code deployment.
                </p>
              </div>
              <button
                onClick={() => setIsSeoModalOpen(false)}
                className="rounded-full p-2 hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSeo} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Page Path / URL <span className="text-red-500">*</span>
                </label>
                <Input
                  placeholder="/ or /locations/tambaram or /conditions-treated/sciatica"
                  value={seoFormData.path}
                  onChange={(e) => setSeoFormData({ ...seoFormData, path: e.target.value })}
                  required
                  className="rounded-xl font-mono text-sm"
                />
                <p className="text-[11px] text-slate-400 mt-1">Must start with / (e.g., /, /blog, /locations/tambaram)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Meta Title
                  </label>
                  <Input
                    placeholder="Page Title for Google"
                    value={seoFormData.title || ''}
                    onChange={(e) => setSeoFormData({ ...seoFormData, title: e.target.value })}
                    className="rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Canonical URL Override
                  </label>
                  <Input
                    placeholder="https://www.drrrbpaincare.com/custom-canonical"
                    value={seoFormData.canonicalUrl || ''}
                    onChange={(e) => setSeoFormData({ ...seoFormData, canonicalUrl: e.target.value })}
                    className="rounded-xl text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Meta Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Summary of the page content for search engines (150-160 chars recommended)..."
                  value={seoFormData.description || ''}
                  onChange={(e) => setSeoFormData({ ...seoFormData, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F52BA]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Keywords (comma separated)
                  </label>
                  <Input
                    placeholder="Pain Specialist, Sciatica, Back Pain"
                    value={seoFormData.keywords || ''}
                    onChange={(e) => setSeoFormData({ ...seoFormData, keywords: e.target.value })}
                    className="rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Robots Directives
                  </label>
                  <Input
                    placeholder="index, follow"
                    value={seoFormData.robots || 'index, follow'}
                    onChange={(e) => setSeoFormData({ ...seoFormData, robots: e.target.value })}
                    className="rounded-xl text-sm"
                  />
                </div>
              </div>

              <hr className="border-slate-100 my-4" />
              <h4 className="text-sm font-bold text-slate-800">Open Graph & Social Media</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    OG Title
                  </label>
                  <Input
                    placeholder="Title for Facebook / LinkedIn"
                    value={seoFormData.ogTitle || ''}
                    onChange={(e) => setSeoFormData({ ...seoFormData, ogTitle: e.target.value })}
                    className="rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    OG Image URL
                  </label>
                  <Input
                    placeholder="https://www.drrrbpaincare.com/assets/banner.jpg"
                    value={seoFormData.ogImage || ''}
                    onChange={(e) => setSeoFormData({ ...seoFormData, ogImage: e.target.value })}
                    className="rounded-xl text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  OG Description
                </label>
                <Input
                  placeholder="Description for social shares"
                  value={seoFormData.ogDescription || ''}
                  onChange={(e) => setSeoFormData({ ...seoFormData, ogDescription: e.target.value })}
                  className="rounded-xl text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-6 mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsSeoModalOpen(false)}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSavingSeo}
                  className="rounded-xl bg-[#0F52BA] text-white hover:bg-blue-700"
                >
                  {isSavingSeo ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Saving & Revalidating...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 size-4" />
                      Save SEO Metadata
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
