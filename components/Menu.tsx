
import React from 'react';
import { Flame, Droplets, Utensils, Star, ChefHat, Sparkles } from 'lucide-react';

const menuItems = [
  {
    title: "Signature Nyama Choma",
    price: "KES 1,200",
    desc: "Premium slow-roasted goat meat, seasoned with traditional salt and herbs. Served with kachumbari and hot ugali.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1000",
    icon: Flame,
    tag: "Fan Favorite",
    color: "bg-orange-600"
  },
  {
    title: "Chef's Mixed Grill Platter",
    price: "KES 2,500",
    desc: "The ultimate feast: Succulent goat, flame-grilled chicken, and beef strips. Perfect for sharing with the squad.",
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1000",
    icon: ChefHat,
    tag: "Bestseller",
    color: "bg-red-600"
  },
  {
    title: "Tamasha Sticky Ribs",
    price: "KES 1,800",
    desc: "Falling-off-the-bone pork ribs glazed with our secret 12-hour house BBQ infusion. Served with golden fries.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1000",
    icon: Utensils,
    tag: "Classic",
    color: "bg-amber-600"
  },
  {
    title: "Loaded Masala Chips",
    price: "KES 650",
    desc: "Crispy golden chips tossed in our signature spicy masala sauce with extra onions, cilantro, and lemon zest.",
    img: "https://images.unsplash.com/photo-1623238913973-21e45cced554?auto=format&fit=crop&q=80&w=1000",
    icon: Sparkles,
    tag: "Quick Bite",
    color: "bg-yellow-600"
  },
  {
    title: "Flame Grilled Kuku Choma",
    price: "KES 1,400",
    desc: "Half farm-fresh chicken, marinated overnight in Kenyan spices and grilled over lava rocks for maximum smoky flavor.",
    img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=1000",
    icon: Flame,
    tag: "New Entry",
    color: "bg-orange-500"
  },
  {
    title: "Tropical Fusion Cocktails",
    price: "From KES 850",
    desc: "Expertly crafted blends of premium spirits, fresh local fruits, and our house-made botanical syrups.",
    img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=1000",
    icon: Droplets,
    tag: "Happy Hour",
    color: "bg-purple-600"
  }
];

const Menu: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-12 h-[2px] bg-amber-600"></span>
            <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-xs">Signature Flavors</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black">Crafted with Passion.</h2>
        </div>
        <p className="max-w-md text-zinc-400 font-medium">
          From the smoky depths of our traditional grill to the vibrant notes of our mixology bar, every item is a tribute to Nairobi's culinary soul.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {menuItems.map((item, idx) => (
          <div key={idx} className="bg-[#161616] rounded-[2rem] overflow-hidden group hover:-translate-y-3 transition-all duration-500 border border-white/5 shadow-2xl flex flex-col">
            <div className="h-72 relative overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className={`absolute top-6 right-6 ${item.color} text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg`}>
                {item.tag}
              </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-black group-hover:text-amber-500 transition-colors leading-tight">{item.title}</h3>
              </div>
              <p className="text-zinc-500 mb-8 text-sm leading-relaxed flex-grow">
                {item.desc}
              </p>
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                <span className="text-white font-black text-lg">{item.price}</span>
                <button className="bg-amber-600/10 hover:bg-amber-600 text-amber-500 hover:text-white p-3 rounded-2xl transition-all duration-300">
                  <item.icon size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20 text-center">
        <button className="group relative px-12 py-5 bg-white text-black font-black uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
          <span className="relative z-10 flex items-center gap-3">
            Download Full Menu
            <Utensils size={18} />
          </span>
          <div className="absolute inset-0 bg-amber-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>
    </div>
  );
};

export default Menu;
