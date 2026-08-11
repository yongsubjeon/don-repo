import React, { useState } from 'react';
import { BlogPost, JournalCategory } from '../types';
import { BookOpen, Calendar, Clock, ArrowRight, Search, Plus } from 'lucide-react';

interface JournalSectionProps {
  posts: BlogPost[];
  onSelectPost: (post: BlogPost) => void;
  onOpenCreatePost: () => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  posts,
  onSelectPost,
  onOpenCreatePost,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<JournalCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { id: JournalCategory; label: string }[] = [
    { id: 'all', label: '전체 (All)' },
    { id: 'story', label: '브랜드 이야기' },
    { id: 'recipe', label: '메뉴 이야기' },
    { id: 'philosophy', label: '경영 철학' },
    { id: 'news', label: '소식 & 리뷰' },
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesCat = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const featuredPost = posts[0];

  return (
    <section id="journal" className="py-24 bg-[#FAF9F6] border-b border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5E2D9] pb-8">
          <div className="space-y-3">
            <div className="sans-ui text-[10px] tracking-[0.3em] uppercase opacity-60 font-bold text-[#2D2926]">
              Stories & Philosophy • 돈까스 저널
            </div>
            <h2 className="serif-display text-4xl sm:text-5xl font-bold text-[#2D2926] tracking-tight">
              용섭이네 돈까스 이야기
            </h2>
            <p className="text-sm sm:text-base text-[#2D2926]/70 font-light leading-relaxed max-w-xl">
              한돈 숙성과 빵가루의 미학, 그리고 성남 중원구에서 전하는 제대로 만든 한 접시 기록
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCreatePost}
              className="sans-ui px-6 py-3 bg-[#2D2926] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#403B37] transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5 text-amber-300" />
              <span>새 아티클 작성</span>
            </button>
          </div>
        </div>

        {/* Featured Story - Editorial Split Banner */}
        {featuredPost && (
          <div
            onClick={() => onSelectPost(featuredPost)}
            className="group relative bg-white border border-[#E5E2D9] hover:border-[#2D2926] transition-all duration-300 cursor-pointer grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[420px] overflow-hidden bg-[#F0EDE5] border-b lg:border-b-0 lg:border-r border-[#E5E2D9]">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="sans-ui px-3 py-1 bg-[#2D2926] text-white text-[9px] font-bold uppercase tracking-[0.2em]">
                  FEATURED ARTICLE
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="sans-ui text-[10px] font-bold text-amber-800 tracking-widest uppercase flex items-center gap-2">
                  <span>{featuredPost.categoryLabel}</span>
                  <span>•</span>
                  <span className="text-[#2D2926]/60">{featuredPost.date}</span>
                </div>

                <h3 className="serif-display text-3xl sm:text-4xl font-bold text-[#2D2926] group-hover:text-amber-800 transition-colors leading-snug">
                  {featuredPost.title}
                </h3>

                <p className="sans-ui text-xs text-[#2D2926]/60 tracking-wide font-light">
                  {featuredPost.subtitle}
                </p>

                <p className="text-sm text-[#2D2926]/80 font-light leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E2D9] flex items-center justify-between text-xs text-[#2D2926] font-semibold">
                <div className="flex items-center gap-2 sans-ui text-[10px] tracking-wider uppercase text-[#2D2926]/60">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{featuredPost.readTime}</span>
                </div>
                <div className="sans-ui text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 text-[#2D2926] group-hover:translate-x-1 transition-transform">
                  <span>READ STORY</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Tabs & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E5E2D9]">
          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`sans-ui text-[10px] tracking-[0.15em] uppercase font-bold px-5 py-2 transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#2D2926] text-white'
                    : 'bg-white border border-[#E5E2D9] text-[#2D2926] hover:bg-[#F0EDE5]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2D2926]/40" />
            <input
              type="text"
              placeholder="저널 스토리 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#E5E2D9] text-xs text-[#2D2926] sans-ui focus:outline-none focus:border-[#2D2926]"
            />
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onSelectPost(post)}
              className="group bg-white border border-[#E5E2D9] hover:border-[#2D2926] blog-card-hover transition-all duration-300 cursor-pointer flex flex-col justify-between p-6"
            >
              <div className="space-y-4">
                <div className="relative aspect-16/10 overflow-hidden bg-[#F0EDE5] border border-[#E5E2D9]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="sans-ui px-2 py-0.5 bg-[#2D2926] text-white text-[9px] font-bold tracking-widest uppercase">
                      {post.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="sans-ui text-[9px] uppercase tracking-widest opacity-60 text-[#2D2926] flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  <span>{post.date}</span>
                  <span>•</span>
                  <Clock className="w-3 h-3" />
                  <span>{post.readTime}</span>
                </div>

                <h3 className="serif-display text-2xl font-bold text-[#2D2926] group-hover:text-amber-800 transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-[#2D2926]/70 font-light line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#E5E2D9] flex items-center justify-between sans-ui text-[10px]">
                <span className="opacity-60 uppercase tracking-wider font-semibold">{post.author}</span>
                <div className="font-bold uppercase tracking-widest text-[#2D2926] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>READ</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
