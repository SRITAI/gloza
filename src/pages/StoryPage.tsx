import { ArrowLeft, ArrowRight, Play, Sparkles, Star } from 'lucide-react';
import type { ServiceItem, StoryItem } from '../types';

interface StoryPageProps {
  story: StoryItem;
  allStories: StoryItem[];
  featuredService?: ServiceItem;
  onBack: () => void;
  onSelectStory: (storyId: string) => void;
  onOpenService: (serviceId: string) => void;
}

export function StoryPage({
  story,
  allStories,
  featuredService,
  onBack,
  onSelectStory,
  onOpenService,
}: StoryPageProps) {
  return (
    <div className="min-h-[84vh] bg-[#0D0D0D] pb-28 text-white">
      <div className="border-b border-white/10 bg-[#0D0D0D]/95">
        <div className="mx-auto flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8 xl:px-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[12.5px] font-bold text-white transition hover:border-[#FFEC00] hover:bg-[#FFEC00] hover:text-[#0F0F0F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-white/70">
            <img src="/images/glowza-icon.png" alt="Glowza" className="h-5 w-5 rounded" />
            Glowza Curation · {story.duration} · {story.views}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 py-9 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Vertical Showcase Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto h-[480px] max-w-[360px] overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:h-[540px]">
              <img
                src={story.image}
                alt={`${story.serifTitle} ${story.sansTitle}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#FFEC00] px-3 py-1 text-[11px] font-extrabold text-[#0F0F0F]">
                <Sparkles className="h-3 w-3" />
                {story.resultStat}
              </span>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[32px] leading-none">
                  <span className="font-serif italic font-semibold">{story.serifTitle}</span>{' '}
                  <span className="font-extrabold tracking-tight">{story.sansTitle}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Story Details + Linked Service */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFEC00]">
              Real rooftop transformation
            </p>
            <h1 className="mt-4 text-[34px] font-extrabold leading-tight sm:text-[42px]">
              <span className="font-serif italic font-semibold text-[#FFEC00]">
                {story.serifTitle}
              </span>{' '}
              {story.sansTitle}
            </h1>
            <p className="mt-4 max-w-[540px] text-[16px] leading-relaxed text-white/80">
              {story.caption}
            </p>

            {featuredService && (
              <div className="mt-8 rounded-[22px] border border-white/15 bg-white/5 p-5 backdrop-blur">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <img
                    src={featuredService.image}
                    alt={featuredService.title}
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFEC00]">
                      Service featured in this story
                    </p>
                    <h2 className="mt-0.5 text-[18px] font-extrabold text-white">
                      {featuredService.title}
                    </h2>
                    <div className="mt-1 flex items-center gap-2 text-[12.5px] text-white/70">
                      <span className="inline-flex items-center gap-1 font-bold text-white">
                        <Star className="h-3.5 w-3.5 fill-[#FFEC00] text-[#FFEC00]" />
                        {featuredService.rating}
                      </span>
                      <span>·</span>
                      <span>Starts at ₹{featuredService.startsAt.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenService(featuredService.id)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#FFEC00] px-5 py-3 text-[13.5px] font-extrabold text-[#0F0F0F] transition hover:bg-white"
                  >
                    Open service
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* More Curations Strip */}
            <div className="mt-10">
              <p className="mb-3 text-[13px] font-bold uppercase tracking-wider text-white/60">
                More transformations
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {allStories.map((st) => {
                  const active = st.id === story.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => onSelectStory(st.id)}
                      className={`group relative h-[120px] overflow-hidden rounded-2xl border text-left transition ${
                        active ? 'border-[#FFEC00]' : 'border-white/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={st.image}
                        alt={st.sansTitle}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/45" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-1 text-[11px] font-bold text-white">
                        <span>{st.sansTitle}</span>
                        <Play className="h-3 w-3 fill-current" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
