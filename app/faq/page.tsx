import { getFaqItems } from '../../lib/wordpress';
import { ET } from '../../components/UI';

export default async function FAQPage() {
  const items = await getFaqItems();

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8 lg:py-24">
      <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Frequently Asked Questions</ET>
      <ET tag="h1" className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">Everything you may want to know.</ET>
      <div className="mt-12 space-y-4">
        {items.map((item: string, i: number) => (
          <div key={i} className="rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-5 md:p-6">
            <ET tag="h3" className="text-lg font-medium">{item}</ET>
            <ET tag="p" className="mt-3 text-sm leading-7 text-white/65">Click and edit this answer with your own response.</ET>
          </div>
        ))}
      </div>
    </section>
  );
}
