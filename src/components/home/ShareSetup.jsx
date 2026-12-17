const GALLERY = [
  'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp',
  'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp',
  'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp',
  'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp',
  'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp',
  'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp',
  'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp',
  'https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp',
  'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/3.webp',
];

function Tile({ src, alt, className, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex items-center justify-center overflow-hidden bg-[#F4EFE8] p-5 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </button>
  );
}

export function ShareSetup({ onExplore }) {
  return (
    <section className="w-full overflow-hidden pt-16 pb-12">
      <div className="px-6 text-center">
        <p className="text-base font-semibold text-[#616161] sm:text-xl">
          Share your setup with
        </p>
        <h2 className="mt-1 text-3xl font-bold text-[#3A3A3A] sm:text-[40px]">
          #FuniroFurniture
        </h2>
      </div>

      {/* Desktop Furniro 3-cluster asymmetric collage */}
      <div className="mx-auto mt-6 hidden max-w-[1440px] grid-cols-[1.08fr_0.56fr_1.12fr] items-center gap-4 px-4 lg:grid">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-[0.45fr_1fr] items-end gap-4">
            <Tile src={GALLERY[0]} alt="Bedside table" className="h-[290px]" onClick={onExplore} />
            <Tile src={GALLERY[1]} alt="Living room sofa" className="h-[250px]" onClick={onExplore} />
          </div>
          <div className="grid grid-cols-[0.62fr_1fr] items-start gap-4">
            <Tile src={GALLERY[2]} alt="Conference chair" className="h-[260px]" onClick={onExplore} />
            <Tile src={GALLERY[3]} alt="Wooden bed angle" className="h-[210px]" onClick={onExplore} />
          </div>
        </div>

        <Tile src={GALLERY[4]} alt="Modern bedroom bed" className="h-[380px] bg-[#F9F1E7]" onClick={onExplore} />

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-[0.9fr_1fr] items-end gap-4">
            <Tile src={GALLERY[5]} alt="Sofa detail" className="h-[290px]" onClick={onExplore} />
            <Tile src={GALLERY[6]} alt="Chair side view" className="h-[340px]" onClick={onExplore} />
          </div>
          <div className="grid grid-cols-[0.65fr_0.95fr] items-start gap-4">
            <Tile src={GALLERY[7]} alt="Wooden bathroom sink" className="h-[210px]" onClick={onExplore} />
            <Tile src={GALLERY[8]} alt="Sofa lounge view" className="h-[175px]" onClick={onExplore} />
          </div>
        </div>
      </div>

      {/* Mobile & tablet grid */}
      <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:hidden">
        {GALLERY.slice(0, 6).map((src, index) => (
          <Tile
            key={src}
            src={src}
            alt={`Furniture setup ${index + 1}`}
            className="aspect-square"
            onClick={onExplore}
          />
        ))}
      </div>
    </section>
  );
}