import { getPropertyData } from '../../lib/wordpress';
import MarqueeStrip from '../../components/MarqueeStrip';
import ContactForm from '../../components/ContactForm';
import FadeIn from '../../components/FadeIn';
import { ET } from '../../components/UI';
import { IconPlay, IconArrowRight } from '../../components/Icons';

export default async function RealEstatePage() {
  const data = await getPropertyData();

  return (
    <>
      <section className="relative h-[58vh] overflow-hidden">
        <img src="[https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=80](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=80)" alt="Luxury real estate hero" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.15),rgba(0,0,0,0.82))]"></div>
      </section>

      <MarqueeStrip />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="mb-12 max-w-3xl">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Landscape Property Films</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Cinematic showcase videos for premium listings.</ET>
        </div>
        <div className="space-y-8">
          {data.landscape.map((property: any, index: number) => (
            <FadeIn key={index} delay={index * 0.06} className="overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.03]">
              <div className="relative aspect-[16/8] overflow-hidden">
                <img src={property.image} alt={property.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.72),rgba(0,0,0,0.12))]"></div>
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <ET tag="p" className="text-xs uppercase tracking-[0.35em] text-white/50">{property.type}</ET>
                  <ET tag="h3" className="mt-3 text-2xl font-semibold tracking-tight md:text-4xl">{property.name}</ET>
                </div>
                <div className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black/35 backdrop-blur-md">
                  <IconPlay className="h-5 w-5 text-white" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-20">
        <div className="mb-12 max-w-3xl">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Vertical Videos</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Agent-based reels built for social reach and personal branding.</ET>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {data.vertical.map((reel: any, index: number) => (
            <FadeIn key={index} delay={index * 0.08} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              <div className="relative mx-auto aspect-[9/16] max-h-[42rem] overflow-hidden">
                <img src={reel.image} alt={reel.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.72),rgba(0,0,0,0.08))]"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <ET tag="p" className="text-[10px] uppercase tracking-[0.32em] text-white/50">Vertical Reel</ET>
                  <ET tag="h3" className="mt-2 text-xl font-semibold tracking-tight">{reel.title}</ET>
                  <ET tag="p" className="mt-2 text-sm leading-6 text-white/70">{reel.subtitle}</ET>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-20">
        <div className="mb-12 max-w-3xl">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Landscape Testimonials</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Premium testimonial films that build trust.</ET>
        </div>
        <div className="grid gap-8">
          {data.testimonials.map((item: any, index: number) => (
            <FadeIn key={index} delay={index * 0.06} className="overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.03]">
              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.5),rgba(0,0,0,0.08))]"></div>
                  <div className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black/35 backdrop-blur-md">
                    <IconPlay className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
                  <ET tag="p" className="text-xs uppercase tracking-[0.34em] text-white/45">Testimonial Film</ET>
                  <ET tag="h3" className="mt-3 text-2xl font-semibold tracking-tight md:text-4xl">{item.title}</ET>
                  <ET tag="p" className="mt-4 max-w-xl text-base leading-7 text-white/65">{item.description}</ET>
                  <button className="mt-6 w-fit px-0 text-white hover:bg-transparent hover:text-white/80 inline-flex items-center">
                    <ET tag="span">Watch Testimonial</ET> <IconArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <ContactForm />
      </section>
    </>
  );
}
