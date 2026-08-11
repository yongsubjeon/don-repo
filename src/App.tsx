import React, { useState, useEffect } from 'react';
import { Product, BlogPost, CartItem } from './types';
import { PRODUCTS, BLOG_POSTS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { ProductSection } from './components/ProductSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { JournalSection } from './components/JournalSection';
import { BlogPostModal } from './components/BlogPostModal';
import { CreatePostModal } from './components/CreatePostModal';
import { TasteCuratorModal } from './components/TasteCuratorModal';
import { BrandStorySection } from './components/BrandStorySection';
import { StoreLocatorSection } from './components/StoreLocatorSection';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('seola_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('seola_wishlist');
      return saved ? JSON.parse(saved) : ['p-matcha-deep', 'p-black-sesame'];
    } catch {
      return ['p-matcha-deep', 'p-black-sesame'];
    }
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    try {
      const saved = localStorage.getItem('seola_posts');
      return saved ? JSON.parse(saved) : BLOG_POSTS;
    } catch {
      return BLOG_POSTS;
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [tasteCuratorOpen, setTasteCuratorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('seola_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('seola_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('seola_posts', JSON.stringify(blogPosts));
    } catch (e) {
      console.error(e);
    }
  }, [blogPosts]);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number, option: 'single' | 'pint' | 'set') => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedOption: option }];
      }
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist operation
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  // Create new blog post
  const handleCreatePost = (newPost: BlogPost) => {
    setBlogPosts([newPost, ...blogPosts]);
    setSelectedPost(newPost);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D3A2C] font-sans antialiased selection:bg-[#2D3A2C] selection:text-[#FAF7F2]">
      {/* Header Navigation */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenTasteCurator={() => setTasteCuratorOpen(true)}
      />

      {/* Main Content Area */}
      <main>
        {/* Hero Slideshow Banner */}
        <HeroCarousel
          onExplore={(tab) => {
            setActiveTab(tab);
            const el = document.getElementById(tab);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenTasteCurator={() => setTasteCuratorOpen(true)}
        />

        {/* Signature Products Section */}
        <ProductSection
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
        />

        {/* Osulloc Style Journal & Blog Section */}
        <JournalSection
          posts={blogPosts}
          onSelectPost={(post) => setSelectedPost(post)}
          onOpenCreatePost={() => setCreatePostOpen(true)}
        />

        {/* Brand Philosophy Section */}
        <BrandStorySection />

        {/* Parlor Store Locator Section */}
        <StoreLocatorSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
        />
      )}

      {selectedPost && (
        <BlogPostModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {createPostOpen && (
        <CreatePostModal
          onClose={() => setCreatePostOpen(false)}
          onCreatePost={handleCreatePost}
        />
      )}

      {tasteCuratorOpen && (
        <TasteCuratorModal
          onClose={() => setTasteCuratorOpen(false)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onSelectPost={(b) => setSelectedPost(b)}
      />
    </div>
  );
}
