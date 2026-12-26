'use client';

// Metadata for SEO
// Since this is a client component, we use the layout for title/meta or just standard head tags.
// But we actually have a problem with client component metadata in Next.js 13+ app router.
// We should ideally have a parent server component.
// For now, I'll add a section with a map.

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle2, Loader2, Star, ExternalLink } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { toast } from 'sonner';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  message: z.string().optional(),
});

export default function AppointmentPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      message: '',
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fields = ['name', 'email', 'phone', 'date', 'time', 'message'] as const;
    fields.forEach((field) => {
      const value = params.get(field);
      if (value) {
        form.setValue(field, value);
      }
    });
  }, [form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setIsSuccess(true);
        toast.success('Appointment booked successfully!');
        form.reset();
      } else {
        const data = await response.json();
        toast.error(data.message || 'Failed to book appointment. Please try again.');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 font-jakarta">
      <Navbar variant="solid" />
      
      <div className="mx-auto max-w-5xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/50">
          <div className="grid md:grid-cols-5">
            {/* Left Side - Info */}
            <div className="bg-[#0F52BA] p-6 text-white md:col-span-2">
              <h1 className="text-3xl font-bold tracking-tight">Book Your Appointment</h1>
              <p className="mt-4 text-blue-100/80">
                Experience precision care and specialized treatment. Schedule your visit with Dr. RajaRajan Balasubramanian, MBBS, MD, DNB, FNB(Pain Medicine), FIPM, FIPP(WIP,USA), DABRM(USA) today.
              </p>
              
              <div className="mt-6 space-y-3.5">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-white/10 p-2">
                    <Clock className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Working Hours</h3>
                    <p className="text-sm text-blue-100/70">Mon - Sat: 10:00 AM - 1:00 PM & 4:00 PM - 8:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-white/10 p-2">
                    <CheckCircle2 className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Confirmation</h3>
                    <p className="text-sm text-blue-100/70">We'll confirm your appointment within a few hours by email and phone call. For immediate help, call or WhatsApp +91 96773 75851.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-white/10 p-2">
                    <Star className="size-5 text-[#FFFF99]" fill="#FFFF99" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Google Business</h3>
                    <p className="text-sm text-blue-100/70">
                      Already on Google? You can also book, view directions, or read reviews on our{' '}
                      <a 
                        href="https://share.google/ehaFKzlcnFXNT44dv" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1 font-bold text-[#FFFF99] hover:underline"
                      >
                        Google Profile <ExternalLink className="size-3" />
                      </a>.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6">
                <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm">
                  <p className="text-sm font-medium italic text-blue-100">
                    &quot;Expert interventional pain management with a patient-first approach.&quot;
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-6 md:col-span-3">
              {isSuccess ? (
                <div className="flex h-full flex-col items-center justify-center text-center p-6">
                  <div className="mb-4 rounded-full bg-green-100 p-4">
                    <CheckCircle2 className="size-12 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Appointment Requested!</h2>
                  <p className="mt-2 text-slate-500">
                    We&apos;ve received your request. Check your email for updates soon.
                  </p>

                  <div className="mt-6 w-full max-w-sm rounded-2xl border border-slate-100 bg-slate-50 p-4 text-left">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-[#0F52BA]/10 p-2.5 text-[#0F52BA]">
                        <Star className="size-5" fill="currentColor" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">Dr. RajaRajan Balasubramanian</h4>
                        <p className="text-xs text-slate-500">Google Business Profile</p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                      You can find directions, see photos, and read patient reviews on our official Google profile.
                    </p>
                    <a
                      href="https://share.google/ehaFKzlcnFXNT44dv"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-200 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900"
                    >
                      View on Google <ExternalLink className="size-3" />
                    </a>
                  </div>

                  <div className="mt-6">
                    <Button 
                      variant="outline"
                      className="rounded-full" 
                      onClick={() => setIsSuccess(false)}
                    >
                      Book Another Appointment
                    </Button>
                  </div>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />

                                <Input placeholder="Varun" className="pl-10 rounded-xl" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />

                                <Input placeholder="+91 98765 43210" className="pl-10 rounded-xl" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                              <Input placeholder="varun@example.com" className="pl-10 rounded-xl" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />

                                <Input 
                                  type="date" 
                                  className="pl-10 rounded-xl" 
                                  min={new Date().toISOString().split('T')[0]}
                                  {...field} 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Time</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />

                                <Input type="time" className="pl-10 rounded-xl" {...field} />
                              </div>
                            </FormControl>
                            <p className="text-[10px] text-slate-500 mt-1.5 ml-1 leading-tight">Available: 10 AM–1 PM and 4 PM–8 PM, Mon–Sat.</p>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <MessageSquare className="absolute left-3 top-4 size-4 text-slate-400" />

                              <Textarea 
                                placeholder="Describe your condition briefly..." 
                                className="min-h-[100px] pl-10 rounded-xl pt-2.5" 
                                {...field} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full rounded-xl bg-[#0F52BA] py-6 text-white transition-all hover:bg-blue-700"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Confirm Appointment'
                      )}
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Reach Our Location</h2>
              <p className="text-sm text-slate-500">1/164, GST Rd, Singaperumal Koil, Tamil Nadu 603204</p>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Deepam+Medlife+Hospital+Singaperumal+Koil+Chennai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#0F52BA] text-sm font-bold hover:underline"
            >
              Get Directions
            </a>
          </div>
          <div className="aspect-[16/6] w-full">
            <iframe 
              src="https://maps.google.com/maps?q=Deepam%20Medlife%20Hospital%20Singaperumal%20Koil%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </main>
  );
}
