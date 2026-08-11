import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';

interface HeroCarouselProps {
  onExplore: (sectionId: string) => void;
  onOpenTasteCurator: () => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onExplore, onOpenTasteCurator }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full min-h-[620px] lg:min-h-[680px] bg-[#FAF9F6] border-b border-[#E5E2D9] overflow-hidden flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[580px]">
        {/* Left Column: Story & Typography */}
        <div className="lg:col-span-6 p-8 sm:p-14 lg:p-16 flex flex-col justify-center gap-6 lg:border-r border-[#E5E2D9] z-10">
          <div className="flex items-center gap-3">
            <span className="sans-ui text-[10px] tracking-[0.3em] uppercase font-bold opacity-60">
              {currentSlide.badge}
            </span>
            <span className="text-[#E5E2D9]">•</span>
            <span className="sans-ui text-[10px] tracking-[0.2em] uppercase font-bold text-amber-800">
              경기도 성남시 중원구
            </span>
          </div>

          <h1 className="serif-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-[#2D2926]">
            {currentSlide.titleKo}
          </h1>

          <p className="sans-ui text-xs tracking-wider uppercase text-[#2D2926]/70 font-semibold">
            {currentSlide.titleSub}
          </p>

          <p className="text-base sm:text-lg leading-relaxed opacity-80 max-w-lg font-light text-[#2D2926]">
            {currentSlide.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 items-center">
            <button
              onClick={() => onExplore(currentSlide.ctaLink)}
              className="sans-ui px-8 py-3.5 bg-[#2D2926] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#403B37] transition-all cursor-pointer shadow-sm"
            >
              {currentSlide.ctaText}
            </button>
            <button
              onClick={onOpenTasteCurator}
              className="sans-ui px-8 py-3.5 border border-[#2D2926] text-[#2D2926] hover:bg-[#F0EDE5] text-[10px] uppercase tracking-[0.2em] font-bold transition-all cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>AI 취향 큐레이션</span>
            </button>
          </div>
        </div>

        {/* Right Column: Visual Product Frame with Organic Shape */}
        <div className="lg:col-span-6 relative bg-[#F0EDE5] min-h-[360px] lg:min-h-full flex items-center justify-center overflow-hidden p-8 sm:p-12">
          {/* Abstract Organic Shape Blur */}
          <div className="absolute w-[360px] h-[360px] bg-[#E8DCC4] organic-shape blur-2xl opacity-60 animate-pulse" />

          {/* Floating Editorial Card Frame */}
          <div className="relative w-72 sm:w-80 bg-white shadow-2xl flex flex-col p-4 border border-[#E5E2D9] transition-all duration-700 hover:scale-102">
            <div className="relative h-72 sm:h-80 overflow-hidden bg-[#EFEAE1] border border-[#E5E2D9]">
              <img
                src={currentSlide.image}
                alt={currentSlide.titleKo}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-4 text-center space-y-1">
              <div className="sans-ui text-[9px] tracking-[0.25em] uppercase opacity-60 font-bold">
                Signature Collection
              </div>
              <div className="serif-display text-2xl font-bold text-[#2D2926]">
                {currentSlide.titleKo.split(' ')[0]}
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute top-8 right-8 w-16 h-16 border border-[#2D2926]/20 rounded-full flex items-center justify-center text-[10px] sans-ui italic bg-white/60 backdrop-blur-xs font-bold text-[#2D2926]">
            0{currentIndex + 1} / 0{HERO_SLIDES.length}
          </div>
        </div>
      </div>

      {/* Slide Navigation Controls */}
      <div className="border-t border-[#E5E2D9] bg-white px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-8 bg-[#2D2926]' : 'w-2 bg-[#E5E2D9]'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="sans-ui text-[10px] tracking-widest uppercase opacity-60 font-bold">
            0{currentIndex + 1} — 0{HERO_SLIDES.length}
          </span>
          <button
            onClick={handlePrev}
            className="p-1.5 border border-[#E5E2D9] hover:bg-[#F0EDE5] transition-colors cursor-pointer text-[#2D2926]"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="p-1.5 border border-[#E5E2D9] hover:bg-[#F0EDE5] transition-colors cursor-pointer text-[#2D2926]"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
