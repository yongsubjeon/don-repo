import React, { useState } from 'react';
import { X, Search, ArrowRight, BookOpen, ShoppingBag } from 'lucide-react';
import { Product, BlogPost } from '../types';
import { PRODUCTS, BLOG_POSTS } from '../data/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectPost: (post: BlogPost) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onSelectPost,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matchedProducts = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.nameKo.toLowerCase().includes(query.toLowerCase()) ||
          p.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
          p.origin.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const matchedPosts = query.trim()
    ? BLOG_POSTS.filter(
        (b) =>
          b.title.toLowerCase().includes(query.toLowerCase()) ||
          b.excerpt.toLowerCase().includes(query.toLowerCase()) ||
          b.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const popularKeywords = ['제주 말차', '흑임자', '인절미', '한라봉 셔벗', '순우유', '홈카페 레시피'];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-2xl overflow-hidden shadow-2xl border border-[#E8E2D5] p-6 space-y-6 max-h-[80vh] flex flex-col">
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b-2 border-[#2D3A2C] pb-3">
          <Search className="w-6 h-6 text-[#2D3A2C] mr-3 shrink-0" />
          <input
            type="text"
            placeholder="아이스크림 메뉴 또는 저널 아티클을 검색하세요..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-base sm:text-lg text-[#2D3A2C] placeholder-stone-400 focus:outline-none font-serif font-bold"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1.5 text-[#5C5549] hover:text-[#2D3A2C] hover:bg-[#EFEAE1] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Popular Keywords */}
        {!query.trim() && (
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-[#8C8270] uppercase tracking-wider">
              인기 추천 검색어
            </h4>
            <div className="flex flex-wrap gap-2">
              {popularKeywords.map((kw) => (
                <button
                  key={kw}
                  onClick={() => setQuery(kw)}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E8E2D5] text-xs text-[#5C5549] hover:bg-[#2D3A2C] hover:text-white transition-colors cursor-pointer"
                >
                  #{kw}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results Container */}
        {query.trim() && (
          <div className="overflow-y-auto space-y-6 flex-1 pr-1">
            {/* Products Results */}
            <div>
              <h4 className="text-xs font-mono font-bold text-[#2D3A2C] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-emerald-800" />
                <span>시그니처 메뉴 ({matchedProducts.length})</span>
              </h4>

              {matchedProducts.length === 0 ? (
                <p className="text-xs text-[#8C8270] py-2">검색된 아이스크림 메뉴가 없습니다.</p>
              ) : (
                <div className="space-y-2">
                  {matchedProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onSelectProduct(p);
                        onClose();
                      }}
                      className="p-3 bg-white rounded-xl border border-[#E8E2D5] hover:border-[#2D3A2C] flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.nameKo}
                          className="w-12 h-12 rounded-lg object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="font-serif font-bold text-xs text-[#2D3A2C]">{p.nameKo}</div>
                          <div className="text-[11px] text-[#8C8270]">{p.shortDesc}</div>
                        </div>
                      </div>
                      <div className="text-xs font-bold text-[#2D3A2C]">{p.price.toLocaleString()}원</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Blog Post Results */}
            <div>
              <h4 className="text-xs font-mono font-bold text-[#2D3A2C] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-amber-800" />
                <span>저널 & 스토리 ({matchedPosts.length})</span>
              </h4>

              {matchedPosts.length === 0 ? (
                <p className="text-xs text-[#8C8270] py-2">검색된 저널 아티클이 없습니다.</p>
              ) : (
                <div className="space-y-2">
                  {matchedPosts.map((b) => (
                    <div
                      key={b.id}
                      onClick={() => {
                        onSelectPost(b);
                        onClose();
                      }}
                      className="p-3 bg-white rounded-xl border border-[#E8E2D5] hover:border-[#2D3A2C] flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div>
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#E2EBDD] text-[#2D3A2C] font-semibold">
                          {b.categoryLabel}
                        </span>
                        <div className="font-serif font-bold text-xs text-[#2D3A2C] mt-1">{b.title}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#2D3A2C]" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
