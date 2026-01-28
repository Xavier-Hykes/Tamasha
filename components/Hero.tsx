
import React from 'react';
import { ChevronRight, Play } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video/Image Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070"
          alt="Tamasha Atmosphere"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <span className="inline-block px-4 py-1.5 bg-amber-600/20 text-amber-500 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-amber-500/20">
          Nairobi's Ultimate Social Spot
        </span>
        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight tracking-tighter">
          Eat. Drink. <span className="text-amber-500">Vibe.</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto font-medium">
          Where Nairobi's finest come to unwind. Experience authentic grill, premium cocktails, and the heartbeat of Kenyan nightlife.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 group"
          >
            Reserve a Spot
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#menu"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold transition-all"
          >
            Explore Menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
