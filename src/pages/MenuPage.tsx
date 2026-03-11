import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePageTitle } from '../hooks/usePageTitle';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Dragon Roll",
    description: "Shrimp tempura, eel, avocado, topped with unagi sauce and spicy mayo.",
    price: "12,500 XAF",
    image: "https://images.unsplash.com/photo-1559700015-597706c5c45b?auto=format&fit=crop&q=80&w=800",
    category: "Sushi"
  },
  {
    id: 2,
    name: "Sashimi Platter",
    description: "Chef's selection of fresh salmon, tuna, and yellowtail.",
    price: "18,000 XAF",
    image: "https://images.unsplash.com/photo-1534482421-0d45a48a73fe?auto=format&fit=crop&q=80&w=800",
    category: "Sushi"
  },
  {
    id: 3,
    name: "Wagyu Beef Tataki",
    description: "Lightly seared Wagyu beef with ponzu sauce and garlic chips.",
    price: "25,000 XAF",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6e9460272?auto=format&fit=crop&q=80&w=800",
    category: "Japanese dishes"
  },
  {
    id: 4,
    name: "Miso Glazed Black Cod",
    description: "Marinated for 24 hours, served with pickled ginger.",
    price: "22,000 XAF",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800",
    category: "Japanese dishes"
  },
  {
    id: 5,
    name: "Peking Duck",
    description: "Crispy skin duck served with pancakes, cucumber, and hoisin sauce.",
    price: "35,000 XAF",
    image: "https://images.unsplash.com/photo-1512058560366-cd2427ffbb62?auto=format&fit=crop&q=80&w=800",
    category: "Chinese dishes"
  },
  {
    id: 6,
    name: "Dim Sum Selection",
    description: "Handcrafted dumplings: Har Gow, Siu Mai, and Char Siu Bao.",
    price: "10,500 XAF",
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&q=80&w=800",
    category: "Chinese dishes"
  },
  {
    id: 7,
    name: "Sora Signature Martini",
    description: "Lychee liqueur, premium vodka, and a hint of elderflower.",
    price: "8,500 XAF",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
    category: "Cocktails"
  },
  {
    id: 8,
    name: "Matcha Lava Cake",
    description: "Warm green tea cake with a molten center and vanilla bean ice cream.",
    price: "6,500 XAF",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c170db06?auto=format&fit=crop&q=80&w=800",
    category: "Desserts"
  },
  // Adding more items to demonstrate filtering and separate page
  {
    id: 9,
    name: "California Roll",
    description: "Crab, avocado, and cucumber.",
    price: "9,000 XAF",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800",
    category: "Sushi"
  },
  {
    id: 10,
    name: "Tempura Udon",
    description: "Thick wheat noodles in a savory broth with crispy shrimp tempura.",
    price: "14,000 XAF",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800",
    category: "Japanese dishes"
  }
];

const CATEGORIES = ["All", "Sushi", "Japanese dishes", "Chinese dishes", "Cocktails", "Desserts"];

export const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  usePageTitle('Menu');

  const filteredItems = activeCategory === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 bg-rich-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Culinary Excellence</h2>
          <h1 className="text-5xl md:text-7xl font-serif mb-6">Our Full Menu</h1>
          <p className="text-white/50 max-w-2xl mx-auto">
            Explore our curated selection of Asian fusion delicacies, handcrafted by our master chefs using the finest ingredients.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm uppercase tracking-widest transition-all border ${
                activeCategory === cat 
                  ? 'bg-gold text-rich-black border-gold font-bold' 
                  : 'bg-transparent text-white/60 border-white/10 hover:border-gold/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl overflow-hidden group hover:border-gold/30 transition-all flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-rich-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <span className="text-gold text-xs font-bold uppercase tracking-widest">{item.category}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors">{item.name}</h3>
                    <span className="text-gold font-bold whitespace-nowrap ml-4">{item.price}</span>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed mb-6 flex-grow">
                    {item.description}
                  </p>
                  <button className="w-full py-3 border border-gold/20 rounded-xl text-gold text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-rich-black transition-all">
                    Order Now
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};
