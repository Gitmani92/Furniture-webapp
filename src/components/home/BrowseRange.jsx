import { RANGE_CATEGORIES } from '../../data/storeContent';

export function BrowseRange({ onSelect }) {
  return (
    <section className="mx-auto max-w-[1230px] px-6 py-16">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#333333]">Browse The Range</h2>
        <p className="mt-2 text-base text-[#666666]">
          Curated furniture essentials designed for balanced everyday spaces.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {RANGE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className="group flex flex-col items-center text-center"
          >
           <div className="aspect-[381/480] w-full overflow-hidden rounded-[10px] bg-[#F9F1E7] p-6">
  <img
    src={cat.image}
    alt={cat.title}
    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
  />
</div>
            <span className="mt-5 text-2xl font-semibold text-[#333333] group-hover:text-[#B88E2F]">
              {cat.title}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}