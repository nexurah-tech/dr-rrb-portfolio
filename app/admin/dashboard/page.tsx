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
  Search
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

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<AppointmentType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [launchTime, setLaunchTime] = useState('');
  const [isUpdatingLaunch, setIsUpdatingLaunch] = useState(false);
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

  const fetchLaunchTime = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/settings');
      if (response.ok) {
        const data = await response.json();
        // Convert ISO to datetime-local format
        if (data.launch_time) {
          const date = new Date(data.launch_time);
          const formatted = date.toISOString().slice(0, 16);
          setLaunchTime(formatted);
        }
      }
    } catch (error) {
      console.error('Failed to fetch launch time');
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
    fetchLaunchTime();
  }, [fetchAppointments, fetchLaunchTime]);


  const handleUpdateLaunchTime = async () => {
    if (!launchTime) {
      toast.error('Please select a launch date and time');
      return;
    }

    setIsUpdatingLaunch(true);
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ launch_time: new Date(launchTime).toISOString() }),
      });

      if (response.ok) {
        toast.success('Launch configuration updated successfully');
      } else {
        toast.error('Failed to update launch configuration');
      }
    } catch (error) {
      toast.error('An error occurred while updating launch time');
    } finally {
      setIsUpdatingLaunch(false);
    }
  };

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

  const handleLogout = async () => {
    // In a real app, you'd clear the cookie on the server. 
    // For now, we'll just redirect and the API will fail next time.
    document.cookie = "admin_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push('/admin');
  };

  const filteredAppointments = appointments.filter(apt => 
    apt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.phone.includes(searchQuery)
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
              <h1 className="text-xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-xs text-slate-500">Manage your patient appointments</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              className="rounded-full hidden sm:flex"
              onClick={fetchAppointments}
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
        {/* Launch Configuration */}
        <div className="mb-8 rounded-3xl border border-[#FFFF99]/30 bg-[#0a2850] p-6 shadow-lg text-white relative overflow-hidden">
          {/* Accent Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFFF99]/5 rounded-full blur-3xl -mr-16 -mt-16" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-[#FFFF99]/10 p-3 text-[#FFFF99] border border-[#FFFF99]/20">
                <Clock className="size-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight">Launch Configuration</h2>
                <p className="text-xs text-[#FFFF99]/60 font-medium">Set the live production launch date and time</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
              <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#FFFF99]/40 ml-1">Launch Date & Time</label>
                <Input 
                  type="datetime-local" 
                  value={launchTime}
                  onChange={(e) => setLaunchTime(e.target.value)}
                  className="bg-white/5 border-white/10 text-white rounded-xl h-11 w-full sm:w-64 focus:ring-[#FFFF99]/50 focus:border-[#FFFF99]/50 transition-all"
                />
              </div>
              <Button 
                onClick={handleUpdateLaunchTime}
                disabled={isUpdatingLaunch}
                className="bg-[#FFFF99] text-[#0a2850] hover:bg-white font-bold rounded-xl h-11 px-6 shadow-[0_8px_20px_rgba(255,255,153,0.15)] transition-all"
              >
                {isUpdatingLaunch ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle className="mr-2 size-4" />
                    Update Launch
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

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


        {/* Content */}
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
                    <th className="px-6 py-4">Patient</th>
                    <th className="px-6 py-4">Date & Time</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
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
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold
                          ${apt.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                            apt.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                            'bg-red-100 text-red-700'}`}
                        >
                          {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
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
      </main>
    </div>
  );
}
