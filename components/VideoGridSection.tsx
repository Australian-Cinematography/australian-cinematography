import FadeIn from './FadeIn';
import { ET } from './UI';
import { IconPlay } from './Icons';

export default function VideoGridSection({ eyebrow, title, items }: { eyebrow: string, title: string, items: any[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="mb-10 max-w-3xl">
        <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">{eyebrow}</ET>
        <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{title}</ET>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item, index) => (
          <FadeIn key={index} delay={index * 0.05} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={item.image} alt={item.title || item.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.75),rgba(0,0,0,0.08))]"></div>
              <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/35 backdrop-blur-md">
                <IconPlay className="h-4 w-4 text-white" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <ET tag="h3" className="text-2xl font-semibold tracking-tight">{item.title || item.name}</ET>
                <ET tag="p" className="mt-2 text-sm leading-6 text-white/70">{item.subtitle || item.type}</ET>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
