import { getCorporateData } from '../../lib/wordpress';
import MarqueeStrip from '../../components/MarqueeStrip';
import VideoGridSection from '../../components/VideoGridSection';
import ContactForm from '../../components/ContactForm';
import { ET } from '../../components/UI';

const PhotoScrollColumn = ({ images, reverse = false }: { images: string[], reverse?: boolean }) => {
  const animClass = reverse ? 'animate-scroll-down' : 'animate-scroll-up';
  const allImages = [...images, ...images]; 
  return (
    <div className="relative h-[28rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
      <div className={`space-y-4 p-4 ${animClass}`}>
        {allImages.map((img, i) => (
          <div key={i} className="overflow-hidden rounded-[1.4rem]">
            <img src={img} alt="Gallery item" className="h-48 w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default async function CorporatePage() {
  const data = await getCorporateData();

  return (
    <>
      <section className="relative h-[58vh] overflow-hidden">
        <img src="[https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80](https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80)" alt="Corporate hero" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.8))]"></div>
      </section>

      <MarqueeStrip />

      <VideoGridSection eyebrow="Highlight Videos" title="Highlight videos displayed two by two." items={data.highlights} />
      <VideoGridSection eyebrow="Testimonies" title="Corporate testimonies displayed two by two." items={data.testimonies} />
      <VideoGridSection eyebrow="Productions" title="Production work displayed two by two." items={data.productions} />

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="mb-10 max-w-3xl">
          <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Corporate Photography</ET>
          <ET tag="h2" className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Three separate image scrolls for corporate photography.</ET>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <PhotoScrollColumn images={data.photoScrollA} />
          <PhotoScrollColumn images={data.photoScrollB} reverse={true} />
          <PhotoScrollColumn images={data.photoScrollC} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <ContactForm />
      </section>
    </>
  );
}
