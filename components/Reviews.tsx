
import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Faith J",
    date: "Jan 18, 2025",
    text: "Beautiful place to chill when you want to rewind. If you love quiet spaces with no loud music, this is for you",
    rating: 5
  },
  {
    name: "Lela",
    date: "Feb 4, 2023",
    text: "The place was vibrant and fun. The people were chill, the waitress were very attentive. The music was very nice, it was a bit of everything.",
    rating: 4
  },
  {
    name: "Ces A",
    date: "Sep 22, 2023",
    text: "Loved the general aesthetics of this place. It's beautiful and clean and waiters give good service as well.",
    rating: 5
  }
];

const Reviews: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-4">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">Real Stories. Real People.</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 mb-6">Don't take our word for it.</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl font-black text-white">4.1</div>
            <div>
              <div className="flex text-amber-500 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="text-zinc-500 text-sm font-bold">Google Score</p>
            </div>
          </div>
          <p className="text-zinc-400">Join the hundreds of guests who make us their second home in Hurlingham.</p>
        </div>

        <div className="md:col-span-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-[#111111] p-8 rounded-3xl border border-white/5 flex flex-col h-full relative group hover:border-amber-500/20 transition-all">
              <Quote className="text-amber-600/20 absolute top-6 right-6" size={40} />
              <div className="flex text-amber-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill={i < rev.rating ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="text-zinc-300 italic mb-8 flex-grow">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center font-black text-sm">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{rev.name}</h4>
                  <p className="text-xs text-zinc-500 uppercase tracking-tighter">{rev.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
