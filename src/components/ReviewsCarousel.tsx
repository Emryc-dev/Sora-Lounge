import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const REVIEWS = [
  {
    name: "Marcelle T.",
    rating: 5,
    comment: "The best sushi in Douala! The atmosphere is incredible, especially on DJ nights. The service was impeccable and the cocktails were creative.",
    date: "2 weeks ago"
  },
  {
    name: "Jean-Pierre K.",
    rating: 5,
    comment: "Exquisite flavors and top-notch service. The Wagyu beef is a must-try. It melts in your mouth! Definitely coming back for more.",
    date: "1 month ago"
  },
  {
    name: "Sarah L.",
    rating: 4,
    comment: "Beautiful decor and great cocktails. Perfect for a night out with friends. The music was just at the right volume to enjoy conversation.",
    date: "3 weeks ago"
  },
  {
    name: "David M.",
    rating: 5,
    comment: "A hidden gem in Bali. The fusion of flavors is unique and the presentation is like art. Highly recommended for special occasions.",
    date: "5 days ago"
  }
];

export const ReviewsCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative max-w-4xl mx-auto px-12">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {REVIEWS.map((review, idx) => (
            <div className="flex-[0_0_100%] min-w-0 px-4" key={idx}>
              <div className="glass-card p-10 rounded-3xl text-center h-full flex flex-col justify-center">
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-white/80 italic mb-8 leading-relaxed">
                  "{review.comment}"
                </p>
                <div className="flex flex-col items-center">
                  <span className="font-serif text-2xl text-gold mb-1">{review.name}</span>
                  <span className="text-xs text-white/30 uppercase tracking-[0.2em]">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-rich-black transition-all"
        onClick={scrollPrev}
      >
        <ChevronLeft size={24} />
      </button>
      <button
        className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-rich-black transition-all"
        onClick={scrollNext}
      >
        <ChevronRight size={24} />
      </button>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-3 mt-10">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${
              index === selectedIndex ? 'bg-gold w-8' : 'bg-white/20'
            }`}
            onClick={() => scrollTo(index)}
          />
        ))}
      </div>
    </div>
  );
};
