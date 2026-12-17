import { useState } from 'react';
import { FiArrowRight, FiChevronRight } from 'react-icons/fi';
import { INSPIRATION_SLIDES } from '../../data/storeContent';

export function RoomInspiration({ onExplore }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = INSPIRATION_SLIDES[activeIndex];
  const next = INSPIRATION_SLIDES[(activeIndex + 1) % INSPIRATION_SLIDES.length];

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % INSPIRATION_SLIDES.length);
  }

  return (
    <section className="bg-[#FCF8F3] py-12">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-6 lg:flex-row lg:pl-24">
        <div className="lg:w-[400px]">
          <h2 className="text-3xl font-bold text-[#3A3A3A] sm:text-4xl">
            50+ Beautiful rooms inspiration
          </h2>
          <p className="mt-3 text-base text-[#616161]">
            Our stylists created serene room layouts ready to inspire your space.
          </p>
          <button onClick={onExplore} className="mt-6 bg-[#B88E2F] px-8 py-3 font-semibold text-white">
            Explore More
          </button>
        </div>

        <div className="relative flex flex-1 gap-6 overflow-hidden">
          <div className="relative h-[500px] w-full sm:w-[400px] shrink-0">
            <img src={current.image} alt={current.title} className="h-full w-full object-cover" />
            <div className="absolute bottom-6 left-6 flex items-end">
              <div className="bg-white/80 px-7 py-6 backdrop-blur-xs">
                <p className="text-sm text-[#616161]">{current.index} — {current.room}</p>
                <h3 className="text-2xl font-semibold text-[#3A3A3A]">{current.title}</h3>
              </div>
              <button onClick={onExplore} className="flex h-12 w-12 items-center justify-center bg-[#B88E2F] text-white">
                <FiArrowRight />
              </button>
            </div>
          </div>

          <img src={next.image} alt={next.title} className="hidden h-[430px] w-[350px] object-cover sm:block" />

          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute top-1/2 right-4 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#B88E2F] shadow-md"
          >
            <FiChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}