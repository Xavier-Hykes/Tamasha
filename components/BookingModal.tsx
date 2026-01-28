
import React from 'react';
import { X, Calendar, Users, Clock } from 'lucide-react';

interface BookingModalProps {
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ onClose }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for choosing Tamasha! Our host will contact you shortly to confirm your reservation.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl" 
        onClick={onClose}
      ></div>
      
      <div className="relative bg-[#111111] w-full max-w-xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-scale-in">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-12">
          <h2 className="text-3xl font-black mb-2">Reserve Your Table</h2>
          <p className="text-zinc-500 mb-10">Secure the best spot for your night at Hurlingham's #1 Lounge.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="+254..."
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="relative">
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                  <input 
                    required
                    type="date" 
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl pl-11 pr-5 py-3 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                  <select className="w-full bg-zinc-900 border border-white/5 rounded-xl pl-11 pr-5 py-3 text-white text-sm focus:outline-none focus:border-amber-500 appearance-none transition-colors">
                    <option>7:00 PM</option>
                    <option>8:00 PM</option>
                    <option>9:00 PM</option>
                    <option>10:00 PM</option>
                  </select>
                </div>
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Guests</label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                  <select className="w-full bg-zinc-900 border border-white/5 rounded-xl pl-11 pr-5 py-3 text-white text-sm focus:outline-none focus:border-amber-500 appearance-none transition-colors">
                    <option>1-2 People</option>
                    <option>3-5 People</option>
                    <option>6-10 People</option>
                    <option>10+ People</option>
                  </select>
                </div>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-black py-4 rounded-xl transition-all shadow-xl shadow-amber-600/20 active:scale-95"
            >
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
