
import React from 'react';
import { Facebook, Twitter, Linkedin, Music2 } from 'lucide-react';

const Footer: React.FC = () => {
  const socials = [
    { name: 'Facebook', href: 'https://www.facebook.com/Tamashahurlingham/', icon: Facebook },
    { name: 'Twitter', href: 'https://mobile.twitter.com/TheVibeTamasha', icon: Twitter },
    { name: 'TikTok', href: 'https://www.tiktok.com/@tamasha.grill', icon: Music2 },
    { name: 'LinkedIn', href: 'https://ke.linkedin.com/in/walton-reed-99b993236', icon: Linkedin },
  ];

  return (
    <footer className="bg-black py-16 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <div className="max-w-sm">
          <a href="#" className="text-3xl font-black tracking-tighter text-amber-500 mb-6 inline-block">
            TAMASHA<span className="text-white">GRILL</span>
          </a>
          <p className="text-zinc-500 leading-relaxed mb-8">
            The heart of Nairobi's social scene. Authentic grill, legendary vibes, and premium entertainment every single night.
          </p>
          <div className="flex gap-4">
            {socials.map(s => (
              <a 
                key={s.name} 
                href={s.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 hover:bg-amber-600 text-zinc-400 hover:text-white rounded-full flex items-center justify-center transition-all"
              >
                <span className="sr-only">{s.name}</span>
                <s.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Explore</h4>
            <ul className="space-y-3 text-zinc-500 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">The Grill</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Bar Menu</a></li>
              <li><a href="#home" className="hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Vibe</h4>
            <ul className="space-y-3 text-zinc-500 text-sm">
              <li><a href="#reviews" className="hover:text-white transition-colors">Guest Stories</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Vibe Hours</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Live Events</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nightlife</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-zinc-600 uppercase tracking-widest">
        <div className="flex flex-col gap-1">
          <p>© 2026 Tamasha Grill Hurlingham. Authentic Nairobi Vibes.</p>
          <p className="text-[10px] text-zinc-700">Official Email: ntamasharestaurant@gmail.com</p>
        </div>
        <p>Crafted with Excellence by <span className="text-amber-700">Xavier Wrld</span></p>
      </div>
    </footer>
  );
};

export default Footer;
