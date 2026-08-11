import React from 'react';
import { STORES } from '../data/mockData';
import { MapPin, Clock, Phone, Navigation, Utensils } from 'lucide-react';

export const StoreLocatorSection: React.FC = () => {
  return (
    <section id="stores" className="py-24 bg-[#FAF9F6] border-b border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="sans-ui text-[10px] tracking-[0.3em] uppercase opacity-60 font-bold text-[#2D2926]">
            STORE • 매장 안내
          </div>
          <h2 className="serif-display text-4xl sm:text-5xl font-bold text-[#2D2926] tracking-tight">
            용섭이네 돈까스
          </h2>
          <p className="text-sm sm:text-base text-[#2D2926]/80 font-light leading-relaxed">
            돈까스가 생각나는 날, 용섭이네에서 만나요.
          </p>
        </div>

        {/* Store Cards */}
        <div className="max-w-3xl mx-auto">
          {STORES.map((store) => (
            <div
              key={store.id}
              className="bg-white border border-[#E5E2D9] hover:border-[#2D2926] transition-all duration-300 flex flex-col md:flex-row justify-between p-6 sm:p-8 shadow-xs gap-8"
            >
              <div className="md:w-1/2 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="sans-ui px-2.5 py-0.5 bg-[#2D2926] text-white text-[9px] font-bold tracking-widest uppercase">
                      {store.badge}
                    </span>
                    <span className="sans-ui text-[10px] text-amber-800 font-bold">경기도 성남시 중원구</span>
                  </div>

                  <div>
                    <h3 className="serif-display text-3xl font-bold text-[#2D2926]">{store.nameKo}</h3>
                    <p className="sans-ui text-[10px] text-[#2D2926]/50 tracking-wider uppercase mt-0.5">{store.nameEn}</p>
                  </div>

                  <p className="text-sm text-[#2D2926]/80 font-light leading-relaxed">
                    {store.description}
                  </p>
                </div>

                <div className="p-3 bg-[#F0EDE5] border border-[#E5E2D9] text-xs font-semibold text-[#2D2926] flex items-center gap-2 sans-ui">
                  <Utensils className="w-4 h-4 text-amber-800 shrink-0" />
                  <span className="truncate text-[11px]">{store.specialty}</span>
                </div>
              </div>

              <div className="md:w-1/2 space-y-4 flex flex-col justify-between">
                <div className="bg-[#F0EDE5] p-5 border border-[#E5E2D9] text-xs space-y-3 text-[#2D2926]/80 sans-ui">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#2D2926] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#2D2926]">주소</div>
                      <div>{store.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#2D2926] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#2D2926]">영업시간</div>
                      <div>{store.hours}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#2D2926] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#2D2926]">전화문의</div>
                      <div>{store.phone}</div>
                    </div>
                  </div>
                </div>

                <a
                  href={store.mapUrl || 'https://map.naver.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sans-ui w-full py-3.5 bg-[#2D2926] text-white hover:bg-[#403B37] text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <Navigation className="w-4 h-4 text-amber-300" />
                  <span>길찾기 (네이버 지도)</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
