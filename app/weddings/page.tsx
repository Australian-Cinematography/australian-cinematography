import { getWeddingData } from '../../lib/wordpress';
import MarqueeStrip from '../../components/MarqueeStrip';
import VideoGridSection from '../../components/VideoGridSection';
import ContactForm from '../../components/ContactForm';
import { ET } from '../../components/UI';

export default async function WeddingsPage() {
  const data = await getWeddingData();

  return (
    <>
      <section className="relative h-[58vh] overflow-hidden">
        <img src="[https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=80](https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=80)" alt="Wedding hero" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.18),rgba(0,0,0,0.82))]"></div>
      </section>

      <MarqueeStrip />

      <VideoGridSection eyebrow="Reality TV Weddings" title="Reality TV wedding edits displayed two by two." items={data.realityTv} />
      <VideoGridSection eyebrow="Wedding Highlights" title="Wedding highlights displayed two by two." items={data.highlights} />
      <VideoGridSection eyebrow="Wedding Long Form" title="Long-form wedding films displayed two by two." items={data.longForm} />

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="mb-10 max-w-3xl">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Wedding Photography</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">A large scrolling section of wedding photography.</ET>
        </div>
        <div className="relative h-[70rem] overflow-hidden rounded-[2.4rem] border border-white/10 bg-white/[0.03] p-4 md:p-6">
          <div className="grid gap-4 md:grid-cols-2 animate-scroll-up-slow">
            {[...data.photos, ...data.photos, ...data.photos].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-[1.5rem]">
                <img src={img} alt="Wedding photography" className="h-80 w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <ContactForm />
      </section>
    </>
  );
}
