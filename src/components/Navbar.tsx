import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Sparkles, Menu, X, Leaf } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenTasteCurator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  activeTab,
  setActiveTab,
  onOpenCart,
  onOpenSearch,
  onOpenTasteCurator,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'story', label: '브랜드 스토리' },
    { id: 'products', label: '시그니처 메뉴' },
    { id: 'philosophy', label: '경영 철학' },
    { id: 'journal', label: '돈까스 저널' },
    { id: 'stores', label: '매장 안내' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E2D9] transition-all duration-300">
      {/* Top Announcement Bar - Editorial Style */}
      <div className="bg-[#2D2926] text-[#FAF9F6] py-2 px-4 sans-ui text-[10px] tracking-[0.2em] uppercase font-bold text-center flex items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1 bg-[#3E3935] text-[#E8DCC4] px-2 py-0.5 rounded-full text-[9px]">
          <Leaf className="w-3 h-3 text-amber-400" />
          성남 중원구 본점
        </span>
        <span className="hidden sm:inline">친근한 이름, 전문점다운 한 접시 | 경기도 성남시 중원구 돈까스 전문점</span>
        <button
          onClick={onOpenTasteCurator}
          className="inline-flex items-center gap-1 text-[#E8DCC4] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3 h-3 text-amber-300" />
          AI 메뉴 추천
        </button>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 h-20 flex items-center justify-between">
        {/* Left: Desktop Navigation */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#2D2926] hover:text-[#5C5549] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`sans-ui text-xs tracking-[0.15em] uppercase font-bold transition-all py-1 cursor-pointer relative ${
                    isActive
                      ? 'text-[#2D2926]'
                      : 'text-[#2D2926]/60 hover:text-[#2D2926]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2D2926]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Center: Editorial Brand Logo */}
        <div className="text-center cursor-pointer" onClick={() => handleNavClick('home')}>
          <div className="serif-display text-2xl sm:text-3xl tracking-tighter font-bold text-[#2D2926] leading-none">
            용섭이네 돈까스
          </div>
          <div className="sans-ui text-[9px] tracking-[0.3em] uppercase text-[#2D2926]/60 font-bold mt-1">
            YONGSUB TONKATSU • 성남 중원구
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onOpenTasteCurator}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E2EBDD] text-[#2D2926] hover:bg-[#D2E0CB] sans-ui text-[10px] tracking-wider uppercase font-bold transition-all cursor-pointer"
            title="AI 취향 큐레이터"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
            <span>AI Curator</span>
          </button>

          <button
            onClick={onOpenSearch}
            className="p-2 text-[#2D2926] hover:bg-[#F0EDE5] rounded-full transition-colors cursor-pointer"
            title="검색"
          >
            <Search className="w-5 h-5" />
          </button>

          <div className="relative">
            <button
              onClick={() => handleNavClick('products')}
              className="p-2 text-[#2D2926] hover:bg-[#F0EDE5] rounded-full transition-colors cursor-pointer"
              title="위시리스트"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#2D2926] text-white sans-ui text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
          </div>

          <button
            onClick={onOpenCart}
            className="p-2 text-[#2D2926] hover:bg-[#2D2926] hover:text-[#FAF9F6] rounded-full transition-all relative cursor-pointer"
            title="장바구니"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#2D2926] border-2 border-[#FAF9F6] text-[#FAF9F6] sans-ui text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-b border-[#E5E2D9] px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left py-2 sans-ui text-xs tracking-[0.2em] uppercase font-bold text-[#2D2926] border-b border-[#E5E2D9] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTasteCurator();
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#2D2926] text-white sans-ui text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              AI 취향 큐레이터
            </button>
            <span className="sans-ui text-[10px] tracking-widest uppercase opacity-60">SEOUL • JEJU</span>
          </div>
        </div>
      )}
    </header>
  );
};
