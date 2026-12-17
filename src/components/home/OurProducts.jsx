import { useState } from 'react';
import { ProductCard } from '../common/ProductCard';

export function OurProducts({ products, loading, error, wishlistIds, onRetry, onSelect, onAddToCart, onToggleWishlist, onViewShop }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? products : products.slice(0, 4);

  return (
    <section className="mx-auto max-w-[1284px] px-6 py-14">
      <h2 className="text-center text-3xl font-bold text-[#3A3A3A] sm:text-4xl">Our Products</h2>

      {loading && <p className="mt-10 text-center text-[#666666]">Loading furniture...</p>}

      {error && (
        <div className="mt-10 text-center">
          <p className="text-sm text-[#C44545]">{error}</p>
          <button onClick={onRetry} className="mt-3 bg-[#B88E2F] px-5 py-2 text-sm text-white">
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onSelect={onSelect}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              onClick={() => (expanded ? onViewShop() : setExpanded(true))}
              className="w-[245px] border border-[#B88E2F] py-3 font-semibold text-[#B88E2F] hover:bg-[#B88E2F] hover:text-white"
            >
              {expanded ? 'View All in Shop' : 'Show More'}
            </button>
          </div>
        </>
      )}
    </section>
  );
}