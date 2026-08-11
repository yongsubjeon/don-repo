import React, { useState } from 'react';
import { X, Sparkles, RefreshCw, ShoppingBag, Utensils } from 'lucide-react';
import { TasteRecommendation, Product } from '../types';
import { PRODUCTS } from '../data/mockData';

interface TasteCuratorModalProps {
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, option: 'single' | 'set' | 'takeout') => void;
}

export const TasteCuratorModal: React.FC<TasteCuratorModalProps> = ({ onClose, onAddToCart }) => {
  const [diningOccasion, setDiningOccasion] = useState('담백하고 부드러운 혼밥');
  const [texturePreference, setTexturePreference] = useState('부드럽고 담백한 안심(히레)');
  const [flavorPreference, setFlavorPreference] = useState('고기 본연의 감칠맛 + 와사비/소금');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<TasteRecommendation | null>(null);

  const occasionOptions = [
    '담백하고 부드러운 혼밥',
    '치즈가 당기는 풍성한 식사',
    '히레와 치즈 모두 맛보고 싶을 때',
    '카레와 함께 즐기는 든든한 점심',
  ];

  const textureOptions = [
    '부드럽고 담백한 안심(히레)',
    '겉바속촉 자연산 모짜렐라 치즈',
    '둘 다 놓칠 수 없는 콤보 정식',
  ];

  const flavorOptions = [
    '고기 본연의 감칠맛 + 와사비/소금',
    '고소하고 쭉 늘어나는 모짜렐라 치즈',
    '진한 수제 카레에 콕 찍어먹는 맛',
  ];

  const handleCurate = async () => {
    setLoading(true);
    // Client-side quick recommendation or AI API call fallback
    setTimeout(() => {
      let recommendedProduct = PRODUCTS[0]; // Default Hire-katsu
      if (texturePreference.includes('치즈') || occasionOptions[1] === diningOccasion) {
        recommendedProduct = PRODUCTS[1]; // Cheese-katsu
      } else if (texturePreference.includes('콤보') || occasionOptions[2] === diningOccasion) {
        recommendedProduct = PRODUCTS[2]; // Combo
      }

      setRecommendation({
        recommendedFlavorId: recommendedProduct.id,
        flavorName: recommendedProduct.nameKo,
        tagline: recommendedProduct.shortDesc,
        explanation: `선택하신 [${diningOccasion}]과 [${texturePreference}] 취향을 고려했을 때, 오늘 용섭이네에서 가장 완벽한 만족을 드릴 한 접시입니다.`,
        tastingNotes: recommendedProduct.flavorNotes,
        pairingAdvice: '용섭이네 수제 카레 소스를 함께 추가하시면 더욱 다양한 풍미를 즐기실 수 있습니다.',
      });
      setLoading(false);
    }, 800);
  };

  const matchedProduct = recommendation
    ? PRODUCTS.find((p) => p.id === recommendation.recommendedFlavorId) || PRODUCTS[0]
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#FAF9F6] border border-[#E5E2D9] p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-800" />
            <h2 className="serif-display text-2xl font-bold text-[#2D2926]">
              용섭이네 AI 돈까스 큐레이터
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#2D2926]/70 hover:text-[#2D2926] hover:bg-[#F0EDE5] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!recommendation ? (
          /* Step Questionnaire */
          <div className="space-y-6">
            <p className="text-xs sm:text-sm text-[#2D2926]/80 font-light leading-relaxed">
              오늘 당신의 기분과 취향에 맞는 용섭이네 대표 돈까스 한 접시를 맞춤 추천해드립니다.
            </p>

            {/* Q1 */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#2D2926] sans-ui">
                1. 오늘 어떤 식사 분위기를 원하시나요?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {occasionOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setDiningOccasion(opt)}
                    className={`p-3 text-left text-xs font-medium border transition-all cursor-pointer sans-ui ${
                      diningOccasion === opt
                        ? 'bg-[#2D2926] text-white border-[#2D2926]'
                        : 'bg-white border-[#E5E2D9] text-[#2D2926]/80 hover:bg-[#F0EDE5]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2 */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#2D2926] sans-ui">
                2. 끌리는 돈까스 식감과 특징
              </label>
              <div className="space-y-2">
                {textureOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setTexturePreference(opt)}
                    className={`w-full p-3 text-left text-xs font-medium border transition-all cursor-pointer sans-ui ${
                      texturePreference === opt
                        ? 'bg-[#2D2926] text-white border-[#2D2926]'
                        : 'bg-white border-[#E5E2D9] text-[#2D2926]/80 hover:bg-[#F0EDE5]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3 */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#2D2926] sans-ui">
                3. 선호하는 소스 / 곁들임 조합
              </label>
              <div className="space-y-2">
                {flavorOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setFlavorPreference(opt)}
                    className={`w-full p-3 text-left text-xs font-medium border transition-all cursor-pointer sans-ui ${
                      flavorPreference === opt
                        ? 'bg-[#2D2926] text-white border-[#2D2926]'
                        : 'bg-white border-[#E5E2D9] text-[#2D2926]/80 hover:bg-[#F0EDE5]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              onClick={handleCurate}
              disabled={loading}
              className="w-full py-4 bg-[#2D2926] hover:bg-[#403B37] text-white sans-ui text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                  <span>맞춤 메뉴 추천 분석 중...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>오늘의 돈까스 추천받기</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Recommendation Result View */
          <div className="space-y-6 animate-fade-in">
            <div className="bg-[#F0EDE5] p-6 border border-[#E5E2D9] text-center space-y-3">
              <span className="sans-ui px-3 py-1 bg-[#2D2926] text-white text-[10px] font-bold uppercase tracking-widest">
                RECOMMENDED FOR YOU
              </span>
              <h3 className="serif-display text-3xl font-bold text-[#2D2926]">
                {recommendation.flavorName}
              </h3>
              <p className="text-xs text-amber-800 font-semibold italic">
                "{recommendation.tagline}"
              </p>
              <p className="text-xs text-[#2D2926]/80 leading-relaxed pt-2">
                {recommendation.explanation}
              </p>
            </div>

            {matchedProduct && (
              <div className="bg-white p-5 border border-[#2D2926] flex flex-col sm:flex-row items-center gap-5">
                <img
                  src={matchedProduct.image}
                  alt={matchedProduct.nameKo}
                  className="w-24 h-24 object-cover border border-[#E5E2D9]"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 text-left space-y-1">
                  <div className="sans-ui text-[10px] font-bold text-amber-800">{matchedProduct.origin}</div>
                  <h4 className="serif-display font-bold text-[#2D2926] text-xl">
                    {matchedProduct.nameKo}
                  </h4>
                  <p className="text-xs text-[#2D2926]/70">{matchedProduct.shortDesc}</p>
                  <div className="serif-display text-lg font-bold text-[#2D2926] pt-1">
                    {matchedProduct.price.toLocaleString()}원
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white p-4 border border-[#E5E2D9] space-y-2 text-xs sans-ui">
              <div className="font-bold text-[#2D2926]">특징 & 팁</div>
              <div className="flex flex-wrap gap-1.5">
                {recommendation.tastingNotes.map((note, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-[#F0EDE5] text-[#2D2926] border border-[#E5E2D9]">
                    #{note}
                  </span>
                ))}
              </div>
              <div className="pt-2 text-[#2D2926]/70 font-light">
                <b className="text-[#2D2926]">곁들임 추천:</b> {recommendation.pairingAdvice}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setRecommendation(null)}
                className="flex-1 py-3 bg-white border border-[#E5E2D9] text-[#2D2926] text-xs font-bold sans-ui uppercase tracking-wider hover:bg-[#F0EDE5] transition-colors cursor-pointer"
              >
                다시 선택하기
              </button>
              {matchedProduct && (
                <button
                  onClick={() => {
                    onAddToCart(matchedProduct, 1, 'set');
                    onClose();
                  }}
                  className="flex-1 py-3 bg-[#2D2926] text-white text-xs font-bold sans-ui uppercase tracking-wider hover:bg-[#403B37] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-300" />
                  <span>주문 바로 담기</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
