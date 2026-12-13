import React, { useEffect, useState } from 'react';
import { UI_STRINGS } from '../../data/i18n';
import { Language, VideoReport } from '../../types/news';
import { ResilientImage } from '../ResilientImage';

interface VideoModalProps {
  video: VideoReport | null;
  language: Language;
  onClose: () => void;
  onShare: (title: string) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  language,
  onClose,
  onShare,
}) => {
  const strings = UI_STRINGS[language];
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  useEffect(() => {
    setIsPlaying(true);
    setActiveChapterIdx(0);
  }, [video?.id]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-t-2xl sm:rounded-2xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-[#111113] aspect-video">
          <ResilientImage
            src={video.thumbnailUrl}
            alt={video.title[language]}
            className={`w-full h-full object-cover ${isPlaying ? 'opacity-90' : 'opacity-50'}`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.close}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#D71920] text-white flex items-center justify-center shadow-lg cursor-pointer"
          >
            <span className="material-symbols-outlined text-[32px] material-symbols-filled" aria-hidden="true">
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 py-3 flex items-center justify-between text-white text-[12px] font-mono tabular-nums">
            <span>{video.chapters[activeChapterIdx]?.time ?? '00:00'}</span>
            <div className="flex-1 mx-3 h-1.5 rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full bg-[#D71920] transition-all duration-300"
                style={{
                  width: `${Math.min(
                    100,
                    ((activeChapterIdx + 1) / Math.max(1, video.chapters.length)) * 100
                  )}%`,
                }}
              />
            </div>
            <span>{video.duration}</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB]">
                {video.locationLabel[language]}
              </span>
              <h2 className="font-headline text-[19px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-snug mt-0.5">
                {video.title[language]}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onShare(video.title[language])}
              className="w-9 h-9 rounded-full bg-[#F7F7F8] dark:bg-[#252529] flex items-center justify-center text-[#222222] dark:text-[#F2F2F4] shrink-0 cursor-pointer"
              aria-label={strings.share}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                share
              </span>
            </button>
          </div>

          <p className="text-[14px] text-[#555555] dark:text-[#B8B8C0]">
            {video.description[language]}
          </p>

          <div className="flex flex-col gap-1.5 pt-2 border-t border-[#E0E0E0] dark:border-[#38383E]">
            {video.chapters.map((ch, idx) => (
              <button
                key={ch.time}
                type="button"
                onClick={() => {
                  setActiveChapterIdx(idx);
                  setIsPlaying(true);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 cursor-pointer transition-colors ${
                  activeChapterIdx === idx
                    ? 'bg-[#FFE9E6] dark:bg-[#252529] text-[#690006] dark:text-[#FFB4AB]'
                    : 'hover:bg-[#F7F7F8] dark:hover:bg-[#252529] text-[#222222] dark:text-[#F2F2F4]'
                }`}
              >
                <span className="font-mono text-[12px] font-semibold tabular-nums">
                  {ch.time}
                </span>
                <span className="text-[13px] font-bold">{ch.label[language]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
