import { Target, ShieldCheck, Sparkles, Utensils } from 'lucide-react';

export const BrandStorySection: React.FC = () => {
  return (
    <div id="story" className="space-y-0">
      {/* BRAND STORY */}
      <section className="py-24 bg-[#FAF9F6] border-b border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="sans-ui text-[10px] tracking-[0.3em] uppercase opacity-60 font-bold text-[#2D2926]">
              BRAND STORY • 용섭이네 이야기
            </div>
            <h2 className="serif-display text-4xl sm:text-5xl font-bold text-[#2D2926] tracking-tight">
              제대로 만든 한 접시
            </h2>
            <p className="text-sm sm:text-base text-[#2D2926]/80 font-light leading-relaxed max-w-xl mx-auto">
              여러 가지를 보여주기보다 우리가 잘하는 돈까스에 집중합니다.
              <br />
              친근하게 찾아올 수 있지만 한 접시만큼은 제대로 준비하는 곳.
            </p>
          </div>

          <div className="relative bg-white border border-[#E5E2D9] p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-xs space-y-6">
            <div className="w-12 h-12 bg-[#F0EDE5] border border-[#E5E2D9] text-[#2D2926] flex items-center justify-center mx-auto">
              <Utensils className="w-5 h-5 text-amber-800" />
            </div>

            <p className="serif-display text-2xl sm:text-3xl font-bold text-[#2D2926] leading-snug">
              "용섭이네 돈까스입니다."
            </p>

            <p className="text-sm sm:text-base text-[#2D2926]/70 leading-relaxed font-light max-w-xl mx-auto">
              돈까스가 생각나는 날, 편하게 찾아올 수 있는 동네 돈까스집이 되겠습니다.
              경기도 성남시 중원구에서 매일 고기와 빵가루, 정성을 쏟아 제대로 만듭니다.
            </p>
          </div>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section id="philosophy" className="py-24 bg-[#F0EDE5] border-b border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="sans-ui text-[10px] tracking-[0.3em] uppercase opacity-60 font-bold text-[#2D2926]">
              OUR PHILOSOPHY • 경영 철학
            </div>
            <h2 className="serif-display text-4xl sm:text-5xl font-bold text-[#2D2926] tracking-tight">
              돈까스에 집중한다는 것
            </h2>
            <p className="text-sm sm:text-base text-[#2D2926]/70 font-light leading-relaxed">
              화려함보다 본질에 충실한 한 접시를 내어드리기 위한 용섭이네의 세 가지 다짐
            </p>
          </div>

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Focus */}
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-4 text-center hover:border-[#2D2926] transition-all">
              <div className="sans-ui text-[10px] tracking-[0.3em] uppercase font-bold text-amber-800">
                01. FOCUS
              </div>
              <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E5E2D9] text-[#2D2926] flex items-center justify-center mx-auto">
                <Target className="w-5 h-5 text-amber-800" />
              </div>
              <h3 className="serif-display text-2xl font-bold text-[#2D2926]">
                잘하는 것에 집중합니다.
              </h3>
              <p className="text-xs sm:text-sm text-[#2D2926]/70 leading-relaxed font-light">
                메뉴를 복잡하게 늘리기보다 용섭이네가 잘하는 돈까스 한 접시에 집중합니다.
              </p>
            </div>

            {/* Honest */}
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-4 text-center hover:border-[#2D2926] transition-all">
              <div className="sans-ui text-[10px] tracking-[0.3em] uppercase font-bold text-amber-800">
                02. HONEST
              </div>
              <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E5E2D9] text-[#2D2926] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-5 h-5 text-emerald-800" />
              </div>
              <h3 className="serif-display text-2xl font-bold text-[#2D2926]">
                정직하게 보여드립니다.
              </h3>
              <p className="text-xs sm:text-sm text-[#2D2926]/70 leading-relaxed font-light">
                화려한 말과 과장된 표현보다 메뉴와 가격, 그리고 실제 음식으로 이야기합니다.
              </p>
            </div>

            {/* Refined */}
            <div className="bg-white p-8 border border-[#E5E2D9] space-y-4 text-center hover:border-[#2D2926] transition-all">
              <div className="sans-ui text-[10px] tracking-[0.3em] uppercase font-bold text-amber-800">
                03. REFINED
              </div>
              <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E5E2D9] text-[#2D2926] flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5 text-amber-800" />
              </div>
              <h3 className="serif-display text-2xl font-bold text-[#2D2926]">
                한 접시를 정갈하게 준비합니다.
              </h3>
              <p className="text-xs sm:text-sm text-[#2D2926]/70 leading-relaxed font-light">
                맛뿐만 아니라 고객에게 전달되는 한 접시의 경험까지 중요하게 생각합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="py-20 bg-[#2D2926] text-[#FAF9F6] border-b border-[#2D2926]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 text-center space-y-6">
          <div className="sans-ui text-[10px] tracking-[0.3em] uppercase opacity-60 font-bold text-amber-300">
            BRAND MESSAGE
          </div>
          <h2 className="serif-display text-4xl sm:text-6xl font-bold leading-tight">
            친근한 이름,
            <br />
            <span className="text-amber-200">전문점다운 한 접시.</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400 mx-auto opacity-60" />
          <p className="text-sm sm:text-base text-[#FAF9F6]/80 font-light leading-relaxed max-w-md mx-auto">
            부드럽게 즐기는 히레까스.
            <br />
            고소하게 즐기는 치즈까스.
            <br />
            <strong className="font-semibold text-white mt-2 block">
              오늘도 용섭이네는 돈까스에 집중합니다.
            </strong>
          </p>
        </div>
      </section>
    </div>
  );
};
