import React, { useState } from 'react';
import { UI_STRINGS } from '../../data/i18n';
import { LIVE_CHANNELS } from '../../data/newsData';
import { Language } from '../../types/news';
import { ResilientImage } from '../ResilientImage';

interface LiveTvViewProps {
  language: Language;
  onShareChannel: (title: string) => void;
}

export const LiveTvView: React.FC<LiveTvViewProps> = ({
  language,
  onShareChannel,
}) => {
  const strings = UI_STRINGS[language];
  const [selectedChannelId, setSelectedChannelId] = useState(LIVE_CHANNELS[0].id);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState<'Auto' | '720p' | '480p'>('Auto');

  const channel =
    LIVE_CHANNELS.find((c) => c.id === selectedChannelId) ?? LIVE_CHANNELS[0];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-headline text-[22px] sm:text-[26px] font-bold text-[#222222] dark:text-[#F2F2F4]">
          {strings.liveTvTitle}
        </h1>
        <p className="text-[14px] text-[#555555] dark:text-[#B8B8C0] mt-0.5">
          {strings.liveTvSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Live Broadcast Player */}
        <div className="lg:col-span-8 bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden">
          <div className="relative bg-[#111113] aspect-video">
            <ResilientImage
              src={channel.posterUrl}
              alt={channel.programTitle[language]}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                isPlaying ? 'opacity-90' : 'opacity-50'
              }`}
            />

            {/* Broadcast Overlay Header */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#D71920] text-white text-[11px] font-bold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                <span>{strings.liveTag}</span>
                <span className="font-mono opacity-90">{channel.languageTag}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/75 text-white text-[11px] font-mono tabular-nums">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  visibility
                </span>
                <span>{channel.viewers}</span>
              </div>
            </div>

            {/* Center Play/Pause Button when paused */}
            {!isPlaying && (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Resume live broadcast"
                className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#D71920] text-white flex items-center justify-center shadow-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-[32px] material-symbols-filled" aria-hidden="true">
                  play_arrow
                </span>
              </button>
            )}

            {/* Lower Third Broadcast Ticker */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3.5 sm:p-4 flex flex-col gap-2">
              <p className="text-[14px] sm:text-[16px] font-bold text-white leading-snug">
                {channel.programTitle[language]}
              </p>

              {/* Player Controls */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {isPlaying ? 'pause' : 'play_arrow'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {isMuted ? 'volume_off' : 'volume_up'}
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="Stream quality"
                    value={quality}
                    onChange={(e) => setQuality(e.target.value as 'Auto' | '720p' | '480p')}
                    className="bg-black/70 text-white border border-white/25 rounded px-2 py-1 text-[11px] font-mono"
                  >
                    <option value="Auto">Auto HD</option>
                    <option value="720p">720p</option>
                    <option value="480p">480p</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => onShareChannel(channel.name[language])}
                    aria-label={strings.share}
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      share
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                {channel.name[language]}
              </h2>
              <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0]">
                {channel.anchor[language]}
              </p>
            </div>
            <span className="text-[12px] font-bold text-[#15803D] dark:text-[#86EFAC] whitespace-nowrap">
              {isPlaying ? 'On Air' : 'Paused'}
            </span>
          </div>
        </div>

        {/* Channel Switcher & Broadcast Schedule */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-3.5 flex flex-col gap-2">
            {LIVE_CHANNELS.map((ch) => {
              const active = ch.id === channel.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedChannelId(ch.id);
                    setIsPlaying(true);
                  }}
                  className={`w-full text-left p-2.5 rounded-lg border flex items-center gap-3 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#FFE9E6] dark:bg-[#252529] border-[#D71920]'
                      : 'bg-[#F7F7F8] dark:bg-[#252529] border-transparent hover:border-[#E0E0E0] dark:hover:border-[#38383E]'
                  }`}
                >
                  <ResilientImage
                    src={ch.posterUrl}
                    alt={ch.name[language]}
                    className="w-16 h-12 rounded object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4] truncate">
                      {ch.name[language]}
                    </p>
                    <p className="text-[11px] text-[#555555] dark:text-[#B8B8C0] truncate">
                      {ch.programTitle[language]}
                    </p>
                  </div>
                </button>
              );
            })}
          </section>

          <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex flex-col gap-3">
            <h3 className="text-[14px] font-bold text-[#222222] dark:text-[#F2F2F4]">
              {strings.scheduleTitle}
            </h3>
            <div className="divide-y divide-[#E0E0E0] dark:divide-[#38383E]">
              {channel.schedule.map((slot) => (
                <div key={slot.time} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#767676] dark:text-[#8E8E96] tabular-nums">
                      {slot.time}
                    </p>
                    <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4] mt-0.5">
                      {slot.title[language]}
                    </p>
                  </div>
                  <span
                    className={`text-[11px] font-bold whitespace-nowrap shrink-0 ${
                      slot.isCurrent
                        ? 'text-[#D71920] dark:text-[#FFB4AB]'
                        : 'text-[#767676] dark:text-[#8E8E96]'
                    }`}
                  >
                    {slot.isCurrent ? strings.nowPlaying : strings.upNext}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
