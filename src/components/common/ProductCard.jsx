import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { IoShareSocialSharp } from 'react-icons/io5';
import { MdCompareArrows } from 'react-icons/md';
import { formatCurrency, getOriginalPrice } from '../../utils/format';

export function ProductCard({
  product,
  isWishlisted,
  onSelect,
  onAddToCart,
  onToggleWishlist,
}) {
  const showDiscount = product.discountPercentage >= 5;
  const originalPrice = getOriginalPrice(product.price, product.discountPercentage);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden bg-[#F4F5F7]">
      <div className="relative aspect-[285/301] w-full bg-[#EFEFEF]">
        <img
          src={product.images?.[0] || product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full text-sm font-medium text-white ${
            showDiscount ? 'bg-[#E97171]' : 'bg-[#2EC1AC]'
          }`}
        >
          {showDiscount ? `-${Math.round(product.discountPercentage)}%` : 'New'}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 pb-6">
        <div>
          <h3 className="line-clamp-1 text-lg font-semibold text-[#3A3A3A]">
            {product.title}
          </h3>
          <p className="mt-1 text-sm text-[#666666]">
            {product.brand || product.category}
          </p>
        </div>

        <div className="mt-3 flex items-baseline gap-3">
          <span className="text-lg font-semibold text-[#3A3A3A]">
            {formatCurrency(product.price)}
          </span>
          {showDiscount && (
            <span className="text-sm text-[#898989] line-through">
              {formatCurrency(originalPrice)}
            </span>
          )}
        </div>

        {/* Mobile buttons */}
        <div className="mt-4 flex gap-2 lg:hidden">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-[#B88E2F] py-2 text-sm font-semibold text-white"
          >
            Add to cart
          </button>
          <button
            onClick={() => onSelect(product)}
            className="border border-black/20 bg-white px-3 py-2 text-sm"
          >
            Details
          </button>
        </div>
      </div>

      {/* Desktop Furniro hover overlay */}
      <div
        onClick={() => onSelect(product)}
        className="absolute inset-0 hidden cursor-pointer flex-col items-center justify-center gap-5 bg-[#3A3A3A]/72 opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:flex"
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="w-[202px] bg-white py-3 text-base font-semibold text-[#B88E2F] hover:bg-[#FFF3E3]"
        >
          Add to cart
        </button>

        <div className="flex items-center gap-4 text-sm font-semibold text-white">
          <span className="flex items-center gap-1">
            <IoShareSocialSharp /> Share
          </span>
          <span className="flex items-center gap-1">
            <MdCompareArrows /> Compare
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className="flex items-center gap-1"
          >
            {isWishlisted ? <FaHeart className="text-[#FF8A8A]" /> : <FaRegHeart />}
            {isWishlisted ? 'Liked' : 'Like'}
          </button>
        </div>
      </div>
    </article>
  );
}