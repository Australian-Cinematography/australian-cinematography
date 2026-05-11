import ContactForm from '../../components/ContactForm';
import { ET } from '../../components/UI';
import { IconMail, IconMapPin } from '../../components/Icons';

const ContactInfoPanel = () => (
  <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-10">
    <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Contact Information</ET>
    <ET tag="h1" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Let’s plan your next production.</ET>
    <ET tag="p" className="mt-6 max-w-xl text-base leading-8 text-white/66">Share your production details, preferred crew, shoot locations and required deliverables. We handle wedding, property and corporate productions across Australia.</ET>
    
    <div className="mt-10 space-y-5 text-sm text-white/72">
      <div className="flex items-center gap-3">
        <IconMail className="h-4 w-4 text-white" />
        <ET>contact@australiancinematography.com.au</ET>
      </div>
      <div className="flex items-center gap-3">
        <IconMapPin className="h-4 w-4 text-white" />
        <ET>Melbourne • Sydney • Brisbane • Gold Coast • Perth</ET>
      </div>
    </div>
    
    <div className="mt-10 rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-5">
      <ET tag="p" className="text-xs uppercase tracking-[0.28em] text-white/42">Best for</ET>
      <ET tag="p" className="mt-3 text-sm leading-7 text-white/70">Weddings, real estate campaigns, testimonials, launch events, commercial productions, branded content and multi-location shoots.</ET>
    </div>
  </div>
);

const CoverageMapPanel = () => {
  const cities = [
      { name: "Perth", top: "51%", left: "23%" },
      { name: "Brisbane", top: "37%", left: "73%" },
      { name: "Gold Coast", top: "44%", left: "74%" },
      { name: "Sydney", top: "55%", left: "75%" },
      { name: "Melbourne", top: "67%", left: "67%" }
  ];
  return (
    <div className="rounded-[2rem] border border-white/10 bg-[#0b0b0b] p-6 md:p-8">
      <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Coverage Map</ET>
      <ET tag="h3" className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Australia-wide coverage.</ET>
      <ET tag="p" className="mt-3 max-w-md text-sm leading-7 text-white/62">Available for weddings, real estate and corporate productions across Melbourne, Sydney, Brisbane, Gold Coast and Perth.</ET>
      
      <div className="relative mt-6 min-h-[26rem] rounded-[1.5rem] border border-white/8 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_58%)]">
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="relative h-full w-full max-w-[30rem]">
            <img src="[https://upload.wikimedia.org/wikipedia/commons/8/88/Australia_map_blank.png](https://upload.wikimedia.org/wikipedia/commons/8/88/Australia_map_blank.png)" alt="Australia map" className="h-full w-full object-contain opacity-95 [filter:brightness(1.25)_contrast(1.12)]" />
            {cities.map((city, i) => (
              <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ top: city.top, left: city.left }}>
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

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="flex flex-col gap-12">
        <ContactInfoPanel />
        <ContactForm />
        <CoverageMapPanel />
      </div>
    </section>
  );
}
