
import React from 'react';
import { MapPin, Phone, Mail, Clock, Code2 } from 'lucide-react';

const vibeHours = [
  { day: 'Weekdays', type: 'Chill', hours: '4:00 PM – 5:00 AM' },
  { day: 'Friday', type: 'Peak', hours: '4:00 PM – 5:00 AM' },
  { day: 'Saturday', type: 'Family', hours: '8:00 AM – 11:00 PM' },
  { day: 'Sunday', type: 'DJ Nijo', hours: '4:00 PM – 5:00 AM' },
];

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-6">Ready for the night?</h2>
            <p className="text-xl text-zinc-400">Join us for the best sports viewing, live music, and grill in Hurlingham. We're open until 5 AM.</p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0 text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                <MapPin />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-white text-lg tracking-tight">Our Location</h4>
                <p className="text-zinc-400">Argwings Kodhek Rd, Hurlingham, Nairobi, Kenya</p>
                
                {/* Developer Details Distinguished Here */}
                <div className="mt-4 p-4 bg-zinc-900/40 rounded-2xl border border-white/5 inline-block">
                  <div className="flex items-center gap-2 mb-1">
                    <Code2 size={14} className="text-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Digital Architect</span>
                  </div>
                  <h5 className="text-sm font-bold text-zinc-200 flex items-center gap-2">
                    Xavier Wrld <span className="h-1 w-1 bg-amber-600 rounded-full"></span> 
                    <a href="mailto:xavierwrld@proton.me" className="text-amber-600 hover:underline">Connect</a>
                  </h5>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0 text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                <Phone />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-white text-lg tracking-tight">Reservations & Inquiry</h4>
                <div className="flex flex-col gap-1">
                  <a href="tel:+254202718506" className="text-white hover:text-amber-500 transition-colors font-mono text-lg">+254 20 2718506</a>
                  <a href="tel:0712675673" className="text-zinc-400 hover:text-amber-500 transition-colors font-mono text-base">0712 675 673</a>
                  <a href="tel:0746948319" className="text-zinc-400 hover:text-amber-500 transition-colors font-mono text-base">0746 948 319</a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-amber-600/10 rounded-xl flex items-center justify-center flex-shrink-0 text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                <Mail />
              </div>
              <div>
                <h4 className="font-bold mb-1 text-white text-lg tracking-tight">Email</h4>
                <a href="mailto:ntamasharestaurant@gmail.com" className="text-zinc-400 hover:text-amber-500 transition-colors">ntamasharestaurant@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0d0d0d] p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-[0_0_50px_rgba(217,119,6,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/5 blur-[80px]"></div>
          
          <div className="flex items-center gap-3 mb-10">
            <Clock className="text-amber-500" />
            <h3 className="text-2xl font-black uppercase tracking-tighter">Vibe Hours</h3>
          </div>
          
          <div className="space-y-6">
            {vibeHours.map((h, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-center pb-5 border-b border-white/5 last:border-0 group">
                <div className="flex items-baseline gap-3 mb-1 sm:mb-0">
                  <span className="font-black text-xl group-hover:text-amber-500 transition-colors">{h.day}</span>
                  <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest px-2 py-1 bg-amber-500/10 rounded-full border border-amber-500/20">{h.type}</span>
                </div>
                <div className="text-zinc-400 font-mono text-base">{h.hours}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-8 bg-zinc-900/30 rounded-3xl italic text-zinc-300 text-lg border-l-4 border-amber-600 leading-relaxed font-serif relative">
            <span className="absolute -top-4 left-4 text-6xl text-amber-600/20 opacity-50 select-none">"</span>
            One of the best Lounges in Nairobi. Ample parking space, excellent customer care service. I definitely recommend Tamasha!
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
