import { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/home/HeroSection';
import { OurProducts } from './components/home/OurProducts';
import { RoomInspiration } from './components/home/RoomInspiration';
import { useProducts } from './hooks/useProducts';
import { formatCurrency } from './utils/format';

export default function App() {
  const { products, loading, error, refetch } = useProducts();
  const [route, setRoute] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Safely load saved cart from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('furniro_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync cart changes back to localStorage
  useEffect(() => {
    localStorage.setItem('furniro_cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.product.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function updateQuantity(productId, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }

  function toggleWishlist(productId) {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const handleSelectProduct = (p) => {
    setSelectedProduct(p);
    setRoute('product');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        currentRoute={route}
        cartCount={cartCount}
        onNavigate={setRoute}
        onOpenCart={() => setCartOpen(true)}
      />

      {route === 'home' && (
        <main>
          <HeroSection onShopNow={() => setRoute('shop')} />
          <OurProducts
            products={products}
            loading={loading}
            error={error}
            wishlistIds={wishlistIds}
            onRetry={refetch}
            onSelect={handleSelectProduct}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            onViewShop={() => setRoute('shop')}
          />
          <RoomInspiration onExplore={() => setRoute('shop')} />
        </main>
      )}

      {route === 'shop' && (
        <main className="py-8">
          <div className="mx-auto max-w-7xl px-6">
            <button
              onClick={() => setRoute('home')}
              className="mb-4 text-sm text-[#666666] hover:text-black"
            >
              ← Back to Home
            </button>
          </div>
          <OurProducts
            products={products}
            loading={loading}
            error={error}
            wishlistIds={wishlistIds}
            onRetry={refetch}
            onSelect={handleSelectProduct}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            onViewShop={() => setRoute('shop')}
          />
        </main>
      )}

      {route === 'product' && selectedProduct && (
        <main className="mx-auto max-w-5xl px-6 py-12">
          <button
            onClick={() => setRoute('home')}
            className="mb-6 text-sm text-[#666666] hover:text-black"
          >
            ← Back
          </button>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <img
              src={selectedProduct.images?.[0] || selectedProduct.thumbnail}
              alt={selectedProduct.title}
              className="rounded-lg bg-[#F9F1E7] p-8"
            />
            <div>
              <h1 className="text-3xl font-semibold">{selectedProduct.title}</h1>
              <p className="mt-2 text-2xl text-[#666666]">
                {formatCurrency(selectedProduct.price)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#333333]">
                {selectedProduct.description}
              </p>
              <button
                onClick={() => addToCart(selectedProduct)}
                className="mt-6 border border-black px-8 py-3 font-medium hover:bg-black hover:text-white"
              >
                Add To Cart
              </button>
            </div>
          </div>
        </main>
      )}

      {/* Slide-over Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
          <aside className="flex h-full w-full max-w-md flex-col bg-white p-6">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-semibold">Shopping Cart</h2>
              <button onClick={() => setCartOpen(false)}>Close</button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto py-4">
              {cart.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#666666]">
                  Your cart is empty.
                </p>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      className="h-16 w-16 rounded bg-[#F9F1E7] object-contain p-1"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.product.title}</p>
                      <p className="text-xs text-[#B88E2F]">
                        {item.quantity} × {formatCurrency(item.product.price)}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="h-6 w-6 border text-xs"
                        >
                          -
                        </button>
                        <span className="text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="h-6 w-6 border text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-xs text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-between border-t pt-4 font-semibold">
              <span>Subtotal</span>
              <span className="text-[#B88E2F]">{formatCurrency(subtotal)}</span>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
