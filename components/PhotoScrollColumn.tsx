import React from 'react';

export interface PhotoScrollColumnProps {
  images: string[];
  reverse?: boolean;
}

export const PhotoScrollColumn = ({ images, reverse = false }: PhotoScrollColumnProps) => {
  const animClass = reverse ? 'animate-scroll-down' : 'animate-scroll-up';
  return (
    <div className="relative h-[28rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
      <div className={`space-y-4 p-4 ${animClass}`}>
        {[...images, ...images].map((img: string, idx: number) => (
          <div key={idx} className="overflow-hidden rounded-[1.4rem]">
            <img src={img} alt={`Gallery item ${idx}`} className="h-48 w-full object-cover" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
};
