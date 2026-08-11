import React, { useState } from 'react';
import { Product, FlavorCategory } from '../types';
import { PRODUCTS } from '../data/mockData';
import { Star, Heart, ShoppingBag, Eye, Leaf } from 'lucide-react';

interface ProductSectionProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, option: 'single' | 'pint' | 'set') => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FlavorCategory>('all');

  const categories: { id: FlavorCategory; label: string }[] = [
    { id: 'all', label: '전체 (All)' },
    { id: 'signature', label: '대표 시그니처' },
    { id: 'cheese', label: '치즈까스' },
    { id: 'set', label: '모듬 정식' },
    { id: 'side', label: '사이드' },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="py-24 bg-[#FAF9F6] border-b border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="sans-ui text-[10px] tracking-[0.3em] uppercase opacity-60 font-bold text-[#2D2926]">
            SIGNATURE MENU • 용섭이네 돈까스
          </div>
          <h2 className="serif-display text-4xl sm:text-5xl font-bold text-[#2D2926] tracking-tight">
            돈까스에 빠져보실래요?
          </h2>
          <p className="text-sm sm:text-base text-[#2D2926]/70 font-light leading-relaxed">
            용섭이네 돈까스의 대표 메뉴를 소개합니다.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3 border-b border-[#E5E2D9] pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`sans-ui text-[10px] tracking-[0.2em] uppercase font-bold px-6 py-2.5 transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#2D2926] text-white'
                  : 'bg-white border border-[#E5E2D9] text-[#2D2926] hover:bg-[#F0EDE5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <div
                key={product.id}
                className="group bg-white border border-[#E5E2D9] hover:border-[#2D2926] transition-all duration-300 flex flex-col justify-between p-4 shadow-xs"
              >
                {/* Product Image & Badges */}
                <div className="relative aspect-square overflow-hidden bg-[#F0EDE5] border border-[#E5E2D9]">
                  <img
                    src={product.image}
                    alt={product.nameKo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                    {product.isBest && (
                      <span className="sans-ui px-2 py-0.5 bg-[#2D2926] text-white text-[9px] font-bold tracking-widest uppercase">
                        BEST
                      </span>
                    )}
                    {product.isSeasonal && (
                      <span className="sans-ui px-2 py-0.5 bg-amber-800 text-white text-[9px] font-bold tracking-widest uppercase">
                        SEASONAL
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product);
                    }}
                    className={`absolute top-3 right-3 z-10 p-2 border border-[#E5E2D9] transition-all cursor-pointer ${
                      isWishlisted
                        ? 'bg-rose-50 text-rose-600 border-rose-200'
                        : 'bg-white/90 hover:bg-white text-[#2D2926]'
                    }`}
                    title="관심 상품 등록"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
                  </button>

                  {/* Quick View Hover Overlay */}
                  <div className="absolute inset-0 bg-[#2D2926]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="sans-ui px-5 py-2 bg-white text-[#2D2926] text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>VIEW STORY</span>
                    </button>
                  </div>
                </div>

                {/* Product Content */}
                <div className="pt-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="sans-ui text-[9px] tracking-widest uppercase font-bold text-amber-800 mb-1">
                      {product.origin}
                    </div>

                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="serif-display text-xl font-bold text-[#2D2926] group-hover:text-amber-800 transition-colors cursor-pointer leading-snug"
                    >
                      {product.nameKo}
                    </h3>
                    <p className="sans-ui text-[10px] text-[#2D2926]/50 tracking-wider uppercase mt-0.5">
                      {product.nameEn}
                    </p>

                    <p className="text-xs text-[#2D2926]/70 mt-2 line-clamp-2 font-light leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Rating & Price */}
                  <div className="pt-3 border-t border-[#E5E2D9] flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] text-amber-700 font-bold sans-ui">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>{product.rating}</span>
                        <span className="text-stone-400 font-normal">({product.reviewsCount})</span>
                      </div>
                      <div className="serif-display text-lg font-bold text-[#2D2926] mt-0.5">
                        {product.price.toLocaleString()}원
                      </div>
                    </div>

                    <button
                      onClick={() => onAddToCart(product, 1, 'set')}
                      className="px-3.5 py-2 bg-[#2D2926] text-white hover:bg-[#403B37] sans-ui text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                      title="주문 담기"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
                      <span>담기</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
