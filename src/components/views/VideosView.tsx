import React, { useState } from 'react';
import { UI_STRINGS } from '../../data/i18n';
import { VIDEO_REPORTS } from '../../data/newsData';
import { CategoryId, Language, VideoReport } from '../../types/news';
import { CategoryChips } from '../CategoryChips';
import { ResilientImage } from '../ResilientImage';

interface VideosViewProps {
  language: Language;
  selectedDistrict: string;
  onSelectVideo: (video: VideoReport) => void;
}

export const VideosView: React.FC<VideosViewProps> = ({
  language,
  selectedDistrict,
  onSelectVideo,
}) => {
  const strings = UI_STRINGS[language];
  const [category, setCategory] = useState<CategoryId>('all');

  const filteredVideos = VIDEO_REPORTS.filter((v) => {
    const catOk = category === 'all' || v.category === category;
    const distOk = selectedDistrict === 'all' || v.districtId === selectedDistrict;
    return catOk && distOk;
  });

  const displayList = filteredVideos.length > 0 ? filteredVideos : VIDEO_REPORTS;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-headline text-[22px] sm:text-[26px] font-bold text-[#222222] dark:text-[#F2F2F4]">
          {strings.videosTitle}
        </h1>
        <p className="text-[14px] text-[#555555] dark:text-[#B8B8C0] mt-0.5">
          {strings.videosSubtitle}
        </p>
      </div>

      <CategoryChips
        language={language}
        selectedCategory={category}
        onSelectCategory={setCategory}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayList.map((video) => (
          <article
            key={video.id}
            className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => onSelectVideo(video)}
              className="relative w-full block cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#D71920]"
            >
              <ResilientImage
                src={video.thumbnailUrl}
                alt={video.title[language]}
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[#D71920] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                  <span className="material-symbols-outlined text-[28px] material-symbols-filled" aria-hidden="true">
                    play_arrow
                  </span>
                </span>
              </div>
              <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-[11px] font-semibold tabular-nums">
                {video.duration}
              </span>
            </button>

            <div className="p-4 flex-1 flex flex-col gap-1.5">
              <span className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB]">
                {video.locationLabel[language]}
              </span>
              <h2
                onClick={() => onSelectVideo(video)}
                className="font-headline text-[17px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-snug cursor-pointer hover:underline"
              >
                {video.title[language]}
              </h2>
              <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] line-clamp-2 flex-1">
                {video.description[language]}
              </p>
              <div className="pt-2.5 mt-1 border-t border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between">
                <span className="text-[12px] text-[#767676] dark:text-[#8E8E96] tabular-nums">
                  {video.timeLabel[language]} • {video.viewsLabel[language]}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  className="inline-flex items-center gap-1 text-[12px] font-bold text-[#AE0011] dark:text-[#FFB4AB] cursor-pointer hover:underline"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    play_circle
                  </span>
                  <span>{strings.watchNow}</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
