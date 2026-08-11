import React, { useState } from 'react';
import { X, ThumbsUp, Share2, Clock, Calendar, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { BlogPost, Product } from '../types';
import { PRODUCTS } from '../data/mockData';

interface BlogPostModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, option: 'single' | 'pint' | 'set') => void;
}

export const BlogPostModal: React.FC<BlogPostModalProps> = ({ post, onClose, onAddToCart }) => {
  const [likes, setLikes] = useState(post?.likes || 0);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState<string[]>([
    '글을 읽고 제주 다원의 풍경이 눈앞에 펼쳐지는 듯했어요. 진한 말차 맛 너무 기대됩니다!',
    '레시피 따라서 주말에 집에서 말차 아포가토 만들어 먹어봐야겠어요.',
  ]);
  const [newComment, setNewComment] = useState('');

  if (!post) return null;

  const relatedProduct = PRODUCTS.find((p) => p.id === post.relatedProductId);

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
    } else {
      setLikes(likes - 1);
      setHasLiked(false);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      setComments([...comments, newComment.trim()]);
      setNewComment('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#FAF7F2] rounded-2xl overflow-hidden shadow-2xl border border-[#E8E2D5] my-8 max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="sticky top-0 z-20 bg-[#FAF7F2]/95 backdrop-blur-md px-6 py-4 border-b border-[#E8E2D5] flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-[#E2EBDD] text-[#2D3A2C] text-xs font-semibold">
            {post.categoryLabel}
          </span>
          <button
            onClick={onClose}
            className="p-2 text-[#5C5549] hover:text-[#2D3A2C] hover:bg-[#EFEAE1] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Article Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8">
          {/* Article Title */}
          <div className="space-y-3 text-center max-w-xl mx-auto">
            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#2D3A2C] leading-snug">
              {post.title}
            </h1>
            <p className="text-sm sm:text-base text-[#8C8270] font-sans font-light">
              {post.subtitle}
            </p>

            <div className="flex items-center justify-center gap-4 text-xs font-mono text-[#8C8270] pt-2 border-t border-[#E8E2D5]/60">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
              <span>•</span>
              <span>작성자: {post.author}</span>
            </div>
          </div>

          {/* Cover Image */}
          <div className="rounded-xl overflow-hidden shadow-md max-h-[400px]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quote Block */}
          {post.quote && (
            <div className="bg-[#EFEAE1] border-l-4 border-[#2D3A2C] p-6 rounded-r-xl italic font-serif text-[#2D3A2C] text-base sm:text-lg leading-relaxed my-6">
              {post.quote}
            </div>
          )}

          {/* Article Paragraphs */}
          <div className="space-y-5 text-sm sm:text-base text-[#3E382E] leading-relaxed font-light font-sans">
            {post.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E8E2D5]">
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-[#E8E2D5] text-[#5C5549] text-xs rounded-full font-mono"
              >
                <Tag className="w-3 h-3" />
                #{tag}
              </span>
            ))}
          </div>

          {/* Related Product Link Card */}
          {relatedProduct && (
            <div className="bg-white p-5 rounded-2xl border border-[#2D3A2C]/20 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={relatedProduct.image}
                  alt={relatedProduct.nameKo}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-[11px] text-emerald-800 font-bold uppercase tracking-wider">
                    스토리 속에 등장한 대표 메뉴
                  </div>
                  <h4 className="font-serif font-bold text-[#2D3A2C] text-base">
                    {relatedProduct.nameKo}
                  </h4>
                  <div className="text-xs font-bold text-[#2D3A2C] mt-0.5">
                    {relatedProduct.price.toLocaleString()}원
                  </div>
                </div>
              </div>

              <button
                onClick={() => onAddToCart(relatedProduct, 1, 'pint')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#2D3A2C] hover:bg-[#1E271D] text-[#FAF7F2] text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>스토리속 제품 구매</span>
              </button>
            </div>
          )}

          {/* Actions: Likes & Share */}
          <div className="flex items-center justify-between pt-6 border-t border-[#E8E2D5]">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                hasLiked
                  ? 'bg-amber-600 text-white'
                  : 'bg-white border border-[#D8D0C0] text-[#5C5549] hover:bg-[#EFEAE1]'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${hasLiked ? 'fill-white' : ''}`} />
              <span>좋아요 {likes}</span>
            </button>

            <button
              onClick={() => alert('아티클 링크가 복사되었습니다!')}
              className="flex items-center gap-1.5 px-4 py-2 text-xs text-[#5C5549] hover:text-[#2D3A2C] cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>공유하기</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="pt-6 border-t border-[#E8E2D5] space-y-4">
            <h3 className="text-base font-serif font-bold text-[#2D3A2C]">
              독자 독후감 ({comments.length})
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                placeholder="스토리에 따뜻한 한 마디를 남겨주세요..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-white border border-[#D8D0C0] rounded-xl text-xs text-[#2D3A2C] focus:outline-none focus:border-[#2D3A2C]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#2D3A2C] text-white text-xs font-semibold rounded-xl hover:bg-[#1E271D] transition-colors cursor-pointer"
              >
                등록
              </button>
            </form>

            {/* Comment List */}
            <div className="space-y-3 pt-2">
              {comments.map((comment, idx) => (
                <div key={idx} className="bg-white p-3.5 rounded-xl border border-[#E8E2D5] text-xs text-[#5C5549]">
                  <div className="font-semibold text-[#2D3A2C] mb-1">설아 독자 #{idx + 1}</div>
                  <p className="leading-relaxed">{comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
