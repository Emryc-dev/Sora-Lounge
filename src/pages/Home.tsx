import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  UtensilsCrossed, 
  GlassWater, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Music 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { GalleryGrid } from '../components/GalleryGrid';
import { ReviewsCarousel } from '../components/ReviewsCarousel';
import { ReservationModal } from '../components/ReservationModal';
import { usePageTitle } from '../hooks/usePageTitle';

const REVIEWS = [
  {
    name: "Marcelle T.",
    rating: 5,
    comment: "The best sushi in Douala! The atmosphere is incredible, especially on DJ nights.",
    date: "2 weeks ago"
  },
  {
    name: "Jean-Pierre K.",
    rating: 5,
    comment: "Exquisite flavors and top-notch service. The Wagyu beef is a must-try.",
    date: "1 month ago"
  },
  {
    name: "Sarah L.",
    rating: 4,
    comment: "Beautiful decor and great cocktails. Perfect for a night out with friends.",
    date: "3 weeks ago"
  }
];

export const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  usePageTitle('Home');

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setIsModalOpen(true);
  };

  return (
    <div className="bg-rich-black">
      {/* Hero */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920" 
            alt="Restaurant Background" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-rich-black/60 via-rich-black/40 to-rich-black"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold uppercase tracking-[0.5em] text-sm mb-4 font-sans font-medium">Welcome to Douala's Finest</h2>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-6 leading-tight">
              Sora <span className="text-gold italic">Resto</span> Lounge
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light tracking-wide">
              Where Asian flavors meet vibrant nightlife. Experience a journey of taste and sound in the heart of Bali.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/menu" className="group relative px-8 py-4 bg-gold text-rich-black font-bold rounded-full overflow-hidden transition-all hover:pr-12">
                <span className="relative z-10">VIEW OUR MENU</span>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" size={20} />
              </Link>
              <a href="#reservation" className="px-8 py-4 border border-white/30 hover:border-gold hover:text-gold transition-all font-bold rounded-full">
                RESERVE A TABLE
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-rich-black relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-gold uppercase tracking-widest text-sm mb-4">Our Concept</h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                A Fusion of <span className="italic">Tradition</span> and Modernity
              </h3>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Located in the vibrant Bali district of Douala, Sora Resto Lounge is more than just a restaurant. It's a destination where the art of Japanese sushi and Chinese culinary traditions meet the energy of a contemporary lounge.
              </p>
              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/10 rounded-lg text-gold">
                    <UtensilsCrossed size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-2">Asian Fusion</h4>
                    <p className="text-white/50 text-sm">Masterfully crafted sushi and authentic hot dishes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/10 rounded-lg text-gold">
                    <GlassWater size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-2">Craft Cocktails</h4>
                    <p className="text-white/50 text-sm">Signature drinks inspired by Eastern botanicals.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&q=80&w=800" 
                  alt="Sushi" 
                  className="rounded-2xl w-full h-64 object-cover mt-12"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" 
                  alt="Interior" 
                  className="rounded-2xl w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold/20 blur-[100px] rounded-full"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section id="gallery" className="py-24 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-gold uppercase tracking-widest text-sm mb-4">Visual Journey</h2>
            <h3 className="text-5xl font-serif mb-6">The Sora Experience</h3>
          </div>
          <GalleryGrid />
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=1920" 
            alt="Lounge Atmosphere" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-rich-black via-rich-black/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-gold uppercase tracking-widest text-sm mb-4">Nightlife & Music</h2>
            <h3 className="text-5xl font-serif mb-8 leading-tight">
              Vibrant <span className="italic">Lounge</span> Atmosphere
            </h3>
            <p className="text-white/70 text-lg mb-10">
              As the sun sets over Douala, Sora transforms. Experience live DJ sets, curated playlists, and a sophisticated lounge vibe that keeps the energy high until late.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-6 glass-card p-6 rounded-2xl border-l-4 border-l-gold">
                <div className="text-center">
                  <span className="block text-2xl font-serif font-bold text-gold">FRI</span>
                  <span className="text-xs uppercase tracking-widest opacity-50">Nights</span>
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-1">Sushi & Beats</h4>
                  <p className="text-white/50 text-sm">Deep house and fresh rolls. From 8 PM.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 glass-card p-6 rounded-2xl border-l-4 border-l-gold">
                <div className="text-center">
                  <span className="block text-2xl font-serif font-bold text-gold">SAT</span>
                  <span className="text-xs uppercase tracking-widest opacity-50">Nights</span>
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-1">Lounge Sessions</h4>
                  <p className="text-white/50 text-sm">The city's best DJs spinning eclectic vibes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation */}
      <section id="reservation" className="py-24 bg-rich-black">
        <div className="container mx-auto px-6">
          <div className="glass-card rounded-3xl overflow-hidden grid lg:grid-cols-2">
            <div className="p-12 lg:p-20">
              <h2 className="text-gold uppercase tracking-widest text-sm mb-4">Book Your Experience</h2>
              <h3 className="text-4xl font-serif mb-8">Reservation</h3>
              
              <form className="space-y-6" onSubmit={handleReservationSubmit}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Full Name</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Phone Number</label>
                    <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="+237 ..." />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Date</label>
                    <input required type="date" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Time</label>
                    <input required type="time" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Guests</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors">
                      <option>1 Person</option>
                      <option>2 People</option>
                      <option>4 People</option>
                      <option>6+ People</option>
                    </select>
                  </div>
                </div>
                
                <button type="submit" className="w-full bg-gold hover:bg-gold-dark text-rich-black font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02]">
                  CONFIRM RESERVATION
                </button>
              </form>
            </div>
            
            <div className="hidden lg:block relative">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200" 
                alt="Reservation Background" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/10 mix-blend-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Carousel */}
      <section className="py-24 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-gold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
            <h3 className="text-4xl font-serif mb-6">What Our Guests Say</h3>
          </div>
          
          <ReviewsCarousel />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-rich-black">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-10">
              <div>
                <h3 className="text-3xl font-serif mb-6">Get in Touch</h3>
                <p className="text-white/50 mb-8">We'd love to hear from you. Whether it's for a reservation or a private event inquiry.</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-full text-gold">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Address</p>
                    <p className="text-white">Rue de la Joie, Bali, Douala, Cameroon</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-full text-gold">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Phone</p>
                    <p className="text-white">+237 6XX XXX XXX</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-full text-gold">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Opening Hours</p>
                    <p className="text-white">Mon - Sun: 12:00 PM - 03:00 AM</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4 pt-4">
                <a href="#" className="p-3 glass-card rounded-full hover:bg-gold hover:text-rich-black transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="p-3 glass-card rounded-full hover:bg-gold hover:text-rich-black transition-all">
                  <Music size={20} />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-2 h-[400px] rounded-3xl overflow-hidden grayscale contrast-125 border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.882431742415!2d9.68652331476024!3d4.04342399705943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10611289f6647381%3A0x6381a28756647381!2sBali%2C%20Douala!5e0!3m2!1sen!2scm!4v1650000000000!5m2!1sen!2scm" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
