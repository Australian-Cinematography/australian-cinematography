import { getAboutData } from '../../lib/wordpress';
import MarqueeStrip from '../../components/MarqueeStrip';
import { ET } from '../../components/UI';

export default async function AboutPage() {
  const data = await getAboutData();

  return (
    <>
      <section className="overflow-hidden py-6">
        <div className="flex w-max gap-4 px-6 animate-slide-left">
          {[...data.crewPhotos, ...data.crewPhotos, ...data.crewPhotos].map((img, i) => (
            <div key={i} className="h-56 w-80 shrink-0 overflow-hidden rounded-[1.6rem] border border-white/10">
              <img src={img} alt="Crew behind the scenes" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <MarqueeStrip />

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="mb-10 max-w-3xl">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Behind The Scenes Reels</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">The energy behind every production.</ET>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {data.reels.map((reel: any, index: number) => (
            <div key={index} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              <div className="relative aspect-[9/16] overflow-hidden">
                <img src={reel.image} alt={reel.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.72),rgba(0,0,0,0.08))]"></div>
                <div className="absolute bottom-0 p-5">
                  <ET tag="h3" className="text-xl font-semibold">{reel.title}</ET>
                  <ET tag="p" className="mt-2 text-sm text-white/70">{reel.subtitle}</ET>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-12">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">About The Team</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Built to create premium visual stories.</ET>
          <ET tag="p" className="mt-6 text-base leading-8 text-white/70">We started Australian Cinematography with a simple goal: create content that feels premium, performs online, and leaves a lasting impression. Since day one, our team has focused on blending creativity, professionalism and reliability across weddings, real estate and corporate productions. Our mission is to help brands, couples and businesses tell their story through high-end visuals that stand out.</ET>
        </div>
      </section>
    </>
  );
}
