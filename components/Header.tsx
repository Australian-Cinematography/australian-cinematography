'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ET } from './UI';
import { IconFacebook, IconInstagram, IconLinkedIn } from './Icons';

export default function Header() {
  const pathname = usePathname() || '';
  
  const getPageLabel = () => {
    if (pathname.includes('real-estate')) return "Property";
    if (pathname.includes('corporate')) return "Corporate";
    if (pathname.includes('weddings')) return "Weddings";
    if (pathname.includes('faq')) return "FAQ";
    if (pathname.includes('about')) return "About Us";
    if (pathname.includes('contact')) return "Contact";
    return "Premium Media Company";
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Real Estate', path: '/real-estate' },
    { name: 'Corporate', path: '/corporate' },
    { name: 'Weddings', path: '/weddings' },
    { name: 'FAQ', path: '/faq' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4 lg:px-8">
        <div>
          <ET tag="p" className="text-[10px] uppercase tracking-[0.42em] text-white/40">Australian Cinematography</ET>
          <ET tag="p" className="mt-1 text-sm font-medium text-white/90">{getPageLabel()}</ET>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-white/65 md:flex">
          {navLinks.map(link => (
            <Link key={link.name} href={link.path} className={`transition hover:text-white ${pathname === link.path ? 'text-white' : ''}`}>
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 md:flex">
            <a href="[https://www.facebook.com/profile.php?id=100063463634010](https://www.facebook.com/profile.php?id=100063463634010)" target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"><IconFacebook className="h-5 w-5" /></a>
            <a href="[https://www.instagram.com/australian_cinematography/](https://www.instagram.com/australian_cinematography/)" target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"><IconInstagram className="h-5 w-5" /></a>
            <a href="[https://www.linkedin.com/company/auscinema/](https://www.linkedin.com/company/auscinema/)" target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"><IconLinkedIn className="h-5 w-5" /></a>
          </div>
          <Link href="/contact" className="inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 rounded-full border border-white/15 bg-white px-5 py-2 text-black hover:bg-white/90">
            <ET tag="span" className="text-black text-sm">Enquire Now</ET>
          </Link>
        </div>
      </div>
    </header>
  );
}
