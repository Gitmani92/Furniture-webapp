import { HERO_CONTENT } from '../../data/storeContent';

export function HeroSection({ onShopNow }) {
  return (
    <section className="w-full bg-gradient-to-r from-[#E6DDD0] via-[#EFE7DC] to-[#E3D7C5]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-6 py-12 lg:min-h-[640px] lg:grid-cols-12 lg:px-14">
        {/* DummyJSON furniture showcase image */}
        <div className="flex items-center justify-center lg:col-span-6">
          <img
            src={HERO_CONTENT.image}
            alt={HERO_CONTENT.imageAlt}
            className="max-h-[440px] w-full object-contain drop-shadow-xl"
          />
        </div>

        {/* Furniro cream overlay card */}
        <div className="w-full rounded-[10px] bg-[#FFF3E3] p-8 shadow-sm sm:p-12 lg:col-span-6">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#333333]">
            {HERO_CONTENT.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-[#B88E2F] sm:text-5xl">
            {HERO_CONTENT.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#333333]">
            {HERO_CONTENT.description}
          </p>
          <button
            onClick={onShopNow}
            className="mt-8 bg-[#B88E2F] px-14 py-4 text-base font-bold text-white transition-colors hover:bg-[#997422]"
          >
            {HERO_CONTENT.ctaLabel}
          </button>
        </div>
      </div>
    </section>
  );
}