import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Star, ShieldCheck, Leaf, Sparkles, Check, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, option: 'single' | 'set' | 'takeout') => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<'single' | 'set' | 'takeout'>('set');
  const [addedToast, setAddedToast] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedOption);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#FAF7F2] rounded-2xl overflow-hidden shadow-2xl border border-[#E8E2D5] max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/80 hover:bg-white text-[#2D3A2C] rounded-full shadow-md transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image Section */}
        <div className="md:w-1/2 relative bg-[#EFEAE1] flex items-center justify-center min-h-[300px] md:min-h-full">
          <img
            src={product.image}
            alt={product.nameKo}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-1.5">
            {product.isBest && (
              <span className="px-3 py-1 bg-[#2D3A2C] text-[#E8E2D5] text-xs font-bold rounded-full tracking-wider">
                BEST
              </span>
            )}
            {product.isSeasonal && (
              <span className="px-3 py-1 bg-amber-700 text-white text-xs font-bold rounded-full tracking-wider">
                시즌한정
              </span>
            )}
            {product.isNew && (
              <span className="px-3 py-1 bg-emerald-800 text-white text-xs font-bold rounded-full tracking-wider">
                NEW
              </span>
            )}
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md px-3 py-2 rounded-xl text-white text-xs flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>원산지: {product.origin}</span>
          </div>
        </div>

        {/* Right Product Details */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
          <div>
            {/* Category & Rating */}
            <div className="flex items-center justify-between text-xs text-[#8C8270] mb-1">
              <span className="font-mono tracking-wider uppercase">{product.volume}</span>
              <div className="flex items-center gap-1 text-amber-600 font-medium">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>{product.rating}</span>
                <span className="text-[#8C8270]">({product.reviewsCount})</span>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-serif font-bold text-[#2D3A2C] leading-snug">
              {product.nameKo}
            </h2>
            <p className="text-xs text-[#8C8270] font-mono mt-0.5 tracking-wider">{product.nameEn}</p>

            {/* Price */}
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#2D3A2C]">
                {product.price.toLocaleString()}원
              </span>
              {product.originalPrice && (
                <span className="text-sm text-stone-400 line-through">
                  {product.originalPrice.toLocaleString()}원
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-4 text-sm text-[#5C5549] leading-relaxed font-light border-t border-[#E8E2D5] pt-4">
              {product.description}
            </p>

            {/* Tasting Notes / Sliders */}
            <div className="mt-6 bg-[#EFEAE1]/60 p-4 rounded-xl space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2D3A2C] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                테이스팅 프로필 (Tasting Notes)
              </h4>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#5C5549]">바삭함 (Crispiness)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <span
                        key={level}
                        className={`w-3 h-3 rounded-full ${
                          level <= product.crispiness ? 'bg-amber-600' : 'bg-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#5C5549]">육즙/촉촉함 (Juiciness)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <span
                        key={level}
                        className={`w-3 h-3 rounded-full ${
                          level <= product.juiciness ? 'bg-[#2D3A2C]' : 'bg-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#5C5549]">고소함 (Richness)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <span
                        key={level}
                        className={`w-3 h-3 rounded-full ${
                          level <= product.richness ? 'bg-amber-800' : 'bg-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Ingredients List */}
            <div className="mt-4 pt-2">
              <h4 className="text-xs font-semibold text-[#2D3A2C] mb-2">원재료 & 성분</h4>
              <div className="flex flex-wrap gap-1.5">
                {product.detailedIngredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-white border border-[#E8E2D5] text-[#5C5549] text-xs rounded-md"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quantity and Actions */}
          <div className="pt-4 border-t border-[#E8E2D5] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#2D3A2C]">수량</span>
              <div className="flex items-center border border-[#D8D0C0] rounded-full bg-white overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-[#2D3A2C] hover:bg-[#EFEAE1] transition-colors font-bold"
                >
                  -
                </button>
                <span className="px-4 text-sm font-semibold text-[#2D3A2C]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-[#2D3A2C] hover:bg-[#EFEAE1] transition-colors font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isWishlisted
                    ? 'bg-rose-50 border-rose-300 text-rose-600'
                    : 'bg-white border-[#D8D0C0] text-stone-600 hover:text-stone-900'
                }`}
                title="관심 상품"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
              </button>

              <button
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 rounded-xl bg-[#2D3A2C] hover:bg-[#1E271D] text-[#FAF7F2] font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {addedToast ? (
                  <>
                    <Check className="w-5 h-5 text-emerald-400" />
                    <span>담기 완료!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>{(product.price * quantity).toLocaleString()}원 장바구니 담기</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
