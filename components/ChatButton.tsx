
import React from 'react';
import { MessageCircle } from 'lucide-react';

const ChatButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/254712675673"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
    >
      <div className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl border border-zinc-100">
        Chat with us
      </div>
      <MessageCircle size={28} />
    </a>
  );
};

export default ChatButton;
