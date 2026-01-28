
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const features = [
  'Curated Playlist & Live DJs',
  'Secure Ample Parking',
  'Authentic Kenyan Grill',
  'Open Until Sunrise',
];

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-amber-600 rounded-tl-3xl opacity-50"></div>
        <img
          src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1000"
          alt="Tamasha Interior"
          className="rounded-3xl shadow-2xl relative z-10"
        />
        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-600/10 rounded-3xl -z-0"></div>
      </div>
      
      <div>
        <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">Not just a grill.</span>
        <h2 className="text-4xl md:text-5xl font-black mt-2 mb-6">A Nairobi Legend.</h2>
        <p className="text-xl text-zinc-400 italic font-serif leading-relaxed mb-8">
          "Tamasha Grill Hurlingham is a popular spot known for its vibrant atmosphere, live music, and sports viewing. A venue that celebrates the diverse music selection and overall aesthetics of Nairobi."
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <CheckCircle2 className="text-amber-500 w-5 h-5 flex-shrink-0" />
              <span className="text-zinc-300 font-semibold">{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-4">
          <span className="px-4 py-2 bg-zinc-800 rounded-lg text-sm font-bold">#Grill</span>
          <span className="px-4 py-2 bg-zinc-800 rounded-lg text-sm font-bold">#Nightlife</span>
        </div>
      </div>
    </div>
  );
};

export default About;
