import React from 'react';
import { MapPin, Phone, Utensils } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D2926] text-[#FAF9F6] pt-16 pb-12 border-t border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 space-y-12">
        {/* Top Branding Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#3E3935] pb-10">
          <div>
            <div className="serif-display text-3xl font-bold tracking-tight text-[#FAF9F6]">
              용섭이네 돈까스
            </div>
            <div className="sans-ui text-[10px] tracking-[0.3em] uppercase text-amber-300 font-bold mt-1">
              친근한 이름, 전문점다운 한 접시
            </div>
          </div>

          <p className="text-xs text-[#FAF9F6]/70 font-light max-w-md leading-relaxed">
            경기도 성남시 중원구에서 제대로 만든 한 접시를 준비하는 돈까스 전문점입니다.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-light text-[#FAF9F6]/80">
          {/* Company Info */}
          <div className="space-y-3">
            <h4 className="sans-ui text-[10px] tracking-[0.2em] uppercase font-bold text-amber-300">
              COMPANY INFO
            </h4>
            <div className="space-y-1.5 sans-ui text-xs">
              <div className="text-sm font-bold text-white">용섭이네 돈까스</div>
              <p className="text-[#FAF9F6]/70">대표: 전용섭</p>
              <div className="flex items-center gap-1.5 text-[#FAF9F6]/70">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>경기도 성남시 중원구</span>
              </div>
            </div>
          </div>

          {/* Menu & Pricing */}
          <div className="space-y-3">
            <h4 className="sans-ui text-[10px] tracking-[0.2em] uppercase font-bold text-amber-300">
              SIGNATURE MENU
            </h4>
            <div className="space-y-2 sans-ui text-xs">
              <div className="flex justify-between border-b border-[#3E3935] pb-1">
                <span className="font-semibold text-white">히레까스 (SIGNATURE)</span>
                <span className="text-amber-300 font-bold">20,000원</span>
              </div>
              <div className="flex justify-between border-b border-[#3E3935] pb-1">
                <span className="font-semibold text-white">치즈까스 (CHEESE)</span>
                <span className="text-amber-300 font-bold">18,000원</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#FAF9F6]/70">용섭이네 수제 카레</span>
                <span className="text-amber-300 font-bold">3,500원</span>
              </div>
            </div>
          </div>

          {/* Customer & Hours */}
          <div className="space-y-3">
            <h4 className="sans-ui text-[10px] tracking-[0.2em] uppercase font-bold text-amber-300">
              STORE & HOURS
            </h4>
            <div className="space-y-1 sans-ui text-xs">
              <div className="flex items-center gap-1.5 text-[#FAF9F6]/70">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>031-740-0000</span>
              </div>
              <p className="text-[#FAF9F6]/70">매일 11:30 - 21:00 (BT 15:00 - 17:00)</p>
              <p className="text-[#FAF9F6]/50 text-[11px]">돈까스가 생각나는 날, 편하게 찾아주세요.</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 border-t border-[#3E3935] text-[10px] text-[#FAF9F6]/50 flex flex-col sm:flex-row items-center justify-between gap-4 sans-ui tracking-wider uppercase font-semibold">
          <div>
            © 용섭이네 돈까스. All Rights Reserved.
          </div>
          <div className="flex gap-4 text-[#FAF9F6]/60">
            <span>대표 전용섭</span>
            <span>•</span>
            <span>경기도 성남시 중원구</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
