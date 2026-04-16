import { Award, Clock, Shield, Users } from 'lucide-react';

const perks = [
  {
    icon: Award,
    title: 'Master Barbers',
    desc: 'All our barbers are certified professionals with 5+ years of experience.',
  },
  {
    icon: Shield,
    title: 'Premium Products',
    desc: 'We use only top-tier grooming products from trusted international brands.',
  },
  {
    icon: Clock,
    title: 'On-Time, Every Time',
    desc: 'We respect your schedule. No waiting, no rushing — just pure craftsmanship.',
  },
  {
    icon: Users,
    title: 'Private Suites',
    desc: 'Exclusive private suites available for a fully personal grooming experience.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Barber at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-amber-500 p-6 z-20 hidden md:block">
              <div className="text-4xl font-black text-zinc-950">2012</div>
              <div className="text-xs font-bold tracking-widest uppercase text-zinc-800 mt-1">
                Est. in Jakarta
              </div>
            </div>

            <div className="absolute -top-6 -left-6 w-64 h-64 border border-zinc-700 -z-0" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="h-px w-10 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.25em] uppercase">
                Our Story
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              More Than a Cut —
              <br />
              <span className="text-amber-500">A Ritual</span>
            </h2>

            <p className="text-zinc-400 leading-relaxed mb-4">
              Founded in 2012, NobleCut was born from a singular vision: to
              bring the lost art of traditional barbering into the modern age.
              We believe every man deserves a space where he can unwind, be
              himself, and leave looking his absolute best.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-10">
              Our shop blends the warmth of a classic barber's chair with the
              precision of contemporary technique. From the first handshake to
              the final mirror reveal — everything we do is intentional.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div key={perk.title} className="flex gap-4 items-start">
                    <div className="mt-1 w-10 h-10 shrink-0 flex items-center justify-center border border-zinc-700 bg-zinc-800">
                      <Icon size={16} className="text-amber-500" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">
                        {perk.title}
                      </div>
                      <div className="text-xs text-zinc-500 leading-relaxed">
                        {perk.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
