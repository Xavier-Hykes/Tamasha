
import React from 'react';
import { Trophy, Users, Music, Wine, Calendar } from 'lucide-react';

const stats = [
  { label: '#1 Lounge in Hurlingham', icon: Trophy },
  { label: '98% Guest Satisfaction', icon: Users },
  { label: '05+ Weekly Live Acts', icon: Music },
  { label: '100+ Premium Spirits', icon: Wine },
  { label: '12+ Years of Vibes', icon: Calendar },
];

const Stats: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-30">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-[#1a1a1a] border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center shadow-2xl hover:border-amber-500/30 transition-all group"
          >
            <stat.icon className="w-8 h-8 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-bold text-zinc-100">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
