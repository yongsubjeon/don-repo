import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck, ArrowRight, Check, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkoutStep, setCheckoutStep] = useState(false);
  const [ecoPackaging, setEcoPackaging] = useState(true);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 30000;
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 3000;
  const totalAmount = subtotal + shippingFee;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setOrderComplete(true);
    setTimeout(() => {
      onClearCart();
      setOrderComplete(false);
      setCheckoutStep(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF7F2] border-l border-[#E8E2D5] shadow-2xl flex flex-col justify-between">
          {/* Cart Header */}
          <div className="p-6 border-b border-[#E8E2D5] bg-[#FAF7F2] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#2D3A2C]" />
              <h2 className="text-lg font-serif font-bold text-[#2D3A2C]">
                장바구니 ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#5C5549] hover:text-[#2D3A2C] hover:bg-[#EFEAE1] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Order Completion Overlay */}
          {orderComplete ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-800 text-white flex items-center justify-center shadow-lg">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#2D3A2C]">
                주문이 정갈하게 완료되었습니다!
              </h3>
              <p className="text-xs text-[#5C5549] leading-relaxed max-w-xs">
                드라이아이스와 친환경 보냉 패키지로 정성을 담아 빠르게 배송해드리겠습니다.
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {/* Free Shipping Progress */}
                <div className="bg-[#EFEAE1] p-4 rounded-xl border border-[#E8E2D5] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#2D3A2C] font-semibold">
                    <span>
                      {subtotal >= freeShippingThreshold
                        ? '🎉 무료배송 혜택 적용 완료!'
                        : `${(freeShippingThreshold - subtotal).toLocaleString()}원 더 담으시면 무료배송!`}
                    </span>
                    <span className="font-mono">{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-300 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2D3A2C] transition-all duration-500 rounded-full"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {cartItems.length === 0 ? (
                  <div className="py-20 text-center space-y-3">
                    <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
                    <p className="text-sm text-[#8C8270] font-light">
                      장바구니가 비어 있습니다.
                    </p>
                    <p className="text-xs text-[#A09888]">
                      설아뜰리에 시그니처 메뉴를 만나보세요.
                    </p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-white p-4 rounded-xl border border-[#E8E2D5] flex gap-4 items-center justify-between"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.nameKo}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />

                      <div className="flex-1 space-y-1">
                        <h4 className="font-serif font-bold text-[#2D3A2C] text-sm line-clamp-1">
                          {item.product.nameKo}
                        </h4>
                        <div className="text-xs text-[#8C8270] font-mono">
                          {item.product.volume}
                        </div>
                        <div className="text-xs font-bold text-[#2D3A2C]">
                          {(item.product.price * item.quantity).toLocaleString()}원
                        </div>

                        {/* Quantity adjust */}
                        <div className="flex items-center gap-2 pt-1">
                          <div className="flex items-center border border-[#D8D0C0] rounded-md bg-white">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-0.5 text-xs text-[#2D3A2C]"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs text-[#2D3A2C]"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}

                {/* Packaging Option */}
                {cartItems.length > 0 && (
                  <div className="bg-white p-4 rounded-xl border border-[#E8E2D5] space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#2D3A2C] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ecoPackaging}
                        onChange={(e) => setEcoPackaging(e.target.checked)}
                        className="rounded text-[#2D3A2C] focus:ring-0"
                      />
                      <span>친환경 보냉 보자기 포장 신청 (무료)</span>
                    </label>
                    <p className="text-[11px] text-[#8C8270] pl-5">
                      드라이아이스와 재활용 가능한 생분해성 보냉백으로 안전하게 배송됩니다.
                    </p>
                  </div>
                )}
              </div>

              {/* Cart Footer / Checkout Summary */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-white border-t border-[#E8E2D5] space-y-4">
                  <div className="space-y-1.5 text-xs text-[#5C5549]">
                    <div className="flex justify-between">
                      <span>상품 금액</span>
                      <span className="font-mono">{subtotal.toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span>배송비</span>
                      <span className="font-mono">
                        {shippingFee === 0 ? '무료' : `${shippingFee.toLocaleString()}원`}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#2D3A2C] pt-2 border-t border-[#E8E2D5]">
                      <span>총 결제금액</span>
                      <span className="font-mono text-emerald-900">
                        {totalAmount.toLocaleString()}원
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 rounded-xl bg-[#2D3A2C] hover:bg-[#1E271D] text-[#FAF7F2] font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>주문 결제하기 ({totalAmount.toLocaleString()}원)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
