import React, { useState } from 'react';
import { X, Sparkles, BookOpen, Check } from 'lucide-react';
import { BlogPost, JournalCategory } from '../types';

interface CreatePostModalProps {
  onClose: () => void;
  onCreatePost: (newPost: BlogPost) => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose, onCreatePost }) => {
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState<JournalCategory>('story');
  const [author, setAuthor] = useState('설아뜰리에 에디터');
  const [loading, setLoading] = useState(false);
  const [generatedPost, setGeneratedPost] = useState<Partial<BlogPost> | null>(null);

  const handleGenerateAI = async () => {
    if (!topic.trim()) {
      alert('스토리 주제를 입력해주세요. 예: "우지 말차와 인절미", "여름 한라봉 셔벗"');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/generate-blog-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, category }),
      });
      const data = await res.json();

      setGeneratedPost({
        title: data.title,
        subtitle: data.subtitle,
        excerpt: data.excerpt,
        content: data.paragraphs || [data.excerpt],
        quote: data.quote,
        tags: data.tags || ['설아스토리', '자연디저트'],
      });
    } catch (err) {
      console.error(err);
      alert('스토리 생성 중 오류가 발생하였습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = () => {
    if (!generatedPost || !generatedPost.title) {
      alert('먼저 AI 스토리 작성을 실행하거나 내용을 입력해주세요.');
      return;
    }

    const categoryLabels: Record<JournalCategory, string> = {
      all: '전체',
      story: '재료 이야기',
      recipe: '홈카페 레시피',
      atelier: '아뜰리에 소식',
      essay: '시즌 에세이',
    };

    const newPostObj: BlogPost = {
      id: `story-custom-${Date.now()}`,
      title: generatedPost.title || '새로운 아뜰리에 스토리',
      subtitle: generatedPost.subtitle || '자연의 온기와 함께 전하는 에세이',
      category: category,
      categoryLabel: categoryLabels[category] || '재료 이야기',
      author: author,
      date: new Date().toLocaleDateString('ko-KR').replace(/\. /g, '.').slice(0, -1),
      readTime: '3분 읽기',
      coverImage: '/src/assets/images/hero_matcha_parfait_1786426305889.jpg',
      excerpt: generatedPost.excerpt || '',
      content: generatedPost.content || [],
      quote: generatedPost.quote,
      tags: generatedPost.tags || ['설아아뜰리에'],
      likes: 1,
    };

    onCreatePost(newPostObj);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#FAF7F2] rounded-2xl overflow-hidden shadow-2xl border border-[#E8E2D5] p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#2D3A2C]" />
            <h2 className="text-xl font-serif font-bold text-[#2D3A2C]">
              새 저널 스토리 작성
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#5C5549] hover:text-[#2D3A2C] hover:bg-[#EFEAE1] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#2D3A2C] mb-1">
              스토리 주제 / 키워드
            </label>
            <input
              type="text"
              placeholder="예: 제주 유기농 말차, 인절미 크런치, 여름철 한라봉 에세이..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#D8D0C0] rounded-xl text-xs text-[#2D3A2C] focus:outline-none focus:border-[#2D3A2C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#2D3A2C] mb-1">
                카테고리
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as JournalCategory)}
                className="w-full px-3 py-2.5 bg-white border border-[#D8D0C0] rounded-xl text-xs text-[#2D3A2C] focus:outline-none focus:border-[#2D3A2C]"
              >
                <option value="story">재료 이야기</option>
                <option value="recipe">홈카페 레시피</option>
                <option value="atelier">아뜰리에 소식</option>
                <option value="essay">시즌 에세이</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D3A2C] mb-1">
                작성자 명
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#D8D0C0] rounded-xl text-xs text-[#2D3A2C] focus:outline-none focus:border-[#2D3A2C]"
              />
            </div>
          </div>

          <button
            onClick={handleGenerateAI}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#E2EBDD] hover:bg-[#D2E0CB] text-[#2D3A2C] text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer border border-emerald-800/20 shadow-xs"
          >
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>{loading ? '오설록 감성 스토리 작성 중...' : 'Gemini AI로 브랜딩 스토리 자동 생성'}</span>
          </button>

          {generatedPost && (
            <div className="bg-white p-4 rounded-xl border border-[#E8E2D5] space-y-2 text-xs animate-fade-in">
              <div className="font-bold text-[#2D3A2C] text-sm">{generatedPost.title}</div>
              <div className="text-[#8C8270] italic">{generatedPost.subtitle}</div>
              <p className="text-[#5C5549] line-clamp-3 leading-relaxed">{generatedPost.excerpt}</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-white border border-[#D8D0C0] text-[#5C5549] text-xs font-semibold hover:bg-[#EFEAE1] transition-colors cursor-pointer"
          >
            취소
          </button>
          <button
            onClick={handlePublish}
            disabled={!generatedPost}
            className="flex-1 py-3 rounded-xl bg-[#2D3A2C] text-[#FAF7F2] text-xs font-semibold hover:bg-[#1E271D] disabled:opacity-50 transition-colors cursor-pointer"
          >
            발행하기
          </button>
        </div>
      </div>
    </div>
  );
};
