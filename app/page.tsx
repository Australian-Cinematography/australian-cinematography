import Link from 'next/link';
import { getHomeData } from '../lib/wordpress';
import MarqueeStrip from '../components/MarqueeStrip';
import ContactForm from '../components/ContactForm';
import FadeIn from '../components/FadeIn';
import { ET } from '../components/UI';
import { IconPlay } from '../components/Icons';

export default async function HomePage() {
  const data = await getHomeData();

  return (
    <>
      <section className="relative h-[62vh] overflow-hidden">
        <video className="h-full w-full object-cover opacity-75" autoPlay muted loop playsInline poster="[https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80](https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80)">
          <source src="./home/Website - Banner (Replays in background) - No Sound.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.15),rgba(0,0,0,0.8))]"></div>
      </section>
      
      <MarqueeStrip />

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/real-estate" className="rounded-full border border-white/10 bg-white/[0.04] px-6 py-4 text-left text-white transition hover:bg-white/[0.08]"><ET tag="span" className="text-lg font-medium">Real Estate</ET></Link>
          <Link href="/corporate" className="rounded-full border border-white/10 bg-white/[0.04] px-6 py-4 text-left text-white transition hover:bg-white/[0.08]"><ET tag="span" className="text-lg font-medium">Corporate</ET></Link>
          <Link href="/weddings" className="rounded-full border border-white/10 bg-white/[0.04] px-6 py-4 text-left text-white transition hover:bg-white/[0.08]"><ET tag="span" className="text-lg font-medium">Weddings</ET></Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 lg:px-8 lg:py-8">
        <div className="mb-10 max-w-3xl">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Featured Videos</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Four featured films presented in a premium grid.</ET>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {data.videos.map((video: any, index: number) => (
            <FadeIn key={index} delay={index * 0.05} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={video.image} alt={video.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.72),rgba(0,0,0,0.08))]"></div>
                <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/35 backdrop-blur-md">
                  <IconPlay className="h-4 w-4 text-white" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <ET tag="p" className="text-[10px] uppercase tracking-[0.32em] text-white/50">Featured Video</ET>
                  <ET tag="h3" className="mt-2 text-2xl font-semibold tracking-tight">{video.title}</ET>
                  <ET tag="p" className="mt-2 text-sm leading-6 text-white/70">{video.subtitle}</ET>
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
