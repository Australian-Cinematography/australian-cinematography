import React from 'react';
import { EditableText } from '@/components/ui/EditableText';

export const CoverageMapPanel = () => {
  const cities = [
    { name: "Perth", top: "51%", left: "23%" },
    { name: "Brisbane", top: "37%", left: "73%" },
    { name: "Gold Coast", top: "44%", left: "74%" },
    { name: "Sydney", top: "55%", left: "75%" },
    { name: "Melbourne", top: "67%", left: "67%" }
  ];
  return (
    <div className="rounded-[2rem] border border-white/10 bg-[#0b0b0b] p-6 md:p-8">
      <EditableText tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Coverage Map</EditableText>
      <EditableText tag="h3" className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Australia-wide coverage.</EditableText>
      <EditableText tag="p" className="mt-3 max-w-md text-sm leading-7 text-white/62">Available for weddings, real estate and corporate productions across Melbourne, Sydney, Brisbane, Gold Coast and Perth.</EditableText>
      
      <div className="relative mt-6 min-h-[26rem] rounded-[1.5rem] border border-white/8 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_58%)]">
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="relative h-full w-full max-w-[30rem]">
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/88/Australia_map_blank.png" alt="Australia map" className="h-full w-full object-contain opacity-95 [filter:brightness(1.25)_contrast(1.12)]" />
            {cities.map((city, idx) => (
              <div key={idx} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ top: city.top, left: city.left }}>
                <div className="relative flex flex-col items-center">
                  <span className="h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.15),0_0_24px_rgba(255,255,255,0.65)]"></span>
                  <span className="mt-2 whitespace-nowrap rounded-full border border-white/10 bg-black/80 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/90 backdrop-blur-md">{city.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
