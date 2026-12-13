import React from 'react';
import { UI_STRINGS } from '../data/i18n';
import { DISTRICTS } from '../data/locations';
import { Language } from '../types/news';

interface DistrictFilterProps {
  language: Language;
  selectedDistrict: string;
  selectedTaluka: string;
  onDistrictChange: (districtId: string) => void;
  onTalukaChange: (talukaId: string) => void;
  onReset: () => void;
}

export const DistrictFilter: React.FC<DistrictFilterProps> = ({
  language,
  selectedDistrict,
  selectedTaluka,
  onDistrictChange,
  onTalukaChange,
  onReset,
}) => {
  const strings = UI_STRINGS[language];
  const currentDistrict =
    DISTRICTS.find((d) => d.id === selectedDistrict) ?? DISTRICTS[0];
  const isFiltered = selectedDistrict !== 'all' || selectedTaluka !== 'all';

  return (
    <section
      aria-label={strings.locationTitle}
      className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-3.5 sm:p-4 flex flex-col gap-2.5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className="material-symbols-outlined text-[18px] text-[#D71920] dark:text-[#FFB4AB] shrink-0"
            aria-hidden="true"
          >
            location_on
          </span>
          <h2 className="text-[14px] font-bold text-[#222222] dark:text-[#F2F2F4] truncate">
            {strings.locationTitle}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {isFiltered && (
            <button
              type="button"
              onClick={onReset}
              className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB] hover:underline whitespace-nowrap cursor-pointer"
            >
              {strings.resetFilter}
            </button>
          )}
          <span className="text-[11px] font-bold text-[#690006] dark:text-[#FFB4AB] whitespace-nowrap">
            {strings.stateLabel}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">
            {strings.districtLabel}
          </span>
          <select
            value={selectedDistrict}
            onChange={(e) => onDistrictChange(e.target.value)}
            className="w-full min-h-[40px] rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] text-[#222222] dark:text-[#F2F2F4] text-[13px] py-1.5 px-2.5 focus:outline-none focus:border-[#AE0011] dark:focus:border-[#FFB4AB]"
          >
            {DISTRICTS.map((dist) => (
              <option key={dist.id} value={dist.id}>
                {dist.label[language]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">
            {strings.talukaLabel}
          </span>
          <select
            value={selectedTaluka}
            onChange={(e) => onTalukaChange(e.target.value)}
            className="w-full min-h-[40px] rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] text-[#222222] dark:text-[#F2F2F4] text-[13px] py-1.5 px-2.5 focus:outline-none focus:border-[#AE0011] dark:focus:border-[#FFB4AB]"
          >
            {currentDistrict.talukas.map((tal) => (
              <option key={tal.id} value={tal.id}>
                {tal.label[language]}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
};
