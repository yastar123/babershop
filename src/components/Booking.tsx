import { useState } from 'react';
import { Calendar, Clock, User, Scissors, CheckCircle } from 'lucide-react';

const services = [
  'Signature Haircut',
  'Beard Sculpting',
  'Hot Towel Shave',
  'Full Grooming Package',
];

const barbers = ['Alex Rivera', 'Marco Chen', 'James Okafor', 'Leo Santos'];

const timeSlots = [
  '09:00', '09:45', '10:30', '11:15',
  '13:00', '13:45', '14:30', '15:15',
  '16:00', '16:45', '17:30', '18:15',
];

const perks = [
  {
    icon: Calendar,
    title: 'Flexible Scheduling',
    desc: 'Open 7 days a week, 9 AM to 7 PM. Same-day slots available.',
  },
  {
    icon: User,
    title: 'Choose Your Barber',
    desc: 'Select the barber whose style matches your vibe.',
  },
  {
    icon: Clock,
    title: 'Reminder Notifications',
    desc: "We'll send you a reminder 24 hours and 1 hour before your session.",
  },
];

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    barber: '',
    date: '',
    time: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-28 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="h-px w-10 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.25em] uppercase">
                Reservations
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              Reserve Your
              <br />
              <span className="text-amber-500">Chair Today</span>
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-10 max-w-md">
              Skip the wait. Book your session in advance and walk in like you
              own the place. Our online booking takes less than 2 minutes.
            </p>

            <div className="space-y-6">
              {perks.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className="mt-1 w-10 h-10 shrink-0 flex items-center justify-center bg-amber-500/10 border border-amber-500/30">
                      <Icon size={16} className="text-amber-500" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">
                        {item.title}
                      </div>
                      <div className="text-xs text-zinc-500 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <CheckCircle size={32} className="text-amber-500" />
                </div>
                <h3 className="text-2xl font-black text-white">Booking Confirmed!</h3>
                <p className="text-zinc-400 text-sm max-w-xs">
                  Your session has been reserved. We will reach out to confirm
                  your appointment details shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-3 border border-zinc-700 text-zinc-400 text-xs font-bold tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 transition-colors"
                >
                  Book Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-3 mb-6">
                  <Scissors size={16} className="text-amber-500" />
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    Book an Appointment
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-zinc-600"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+62 xxx xxxx xxxx"
                      className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-zinc-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Service
                    </label>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-sm px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors text-white"
                    >
                      <option value="">Select service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Barber
                    </label>
                    <select
                      name="barber"
                      value={form.barber}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-sm px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors text-white"
                    >
                      <option value="">Any barber</option>
                      {barbers.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Time
                    </label>
                    <select
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-sm px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors text-white"
                    >
                      <option value="">Select time</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-4 bg-amber-500 text-zinc-950 font-black text-sm tracking-widest uppercase hover:bg-amber-400 transition-colors duration-300"
                >
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
