import { VideoItem, AppData } from './types';

export const defaultMarqueeWords: string[] = ["Professional", "Punctual", "Prestige"];

export const defaultSpecialistOptions: string[] = [
  "Photographer", "Videographer", "Drone Pilot", "Editor", "Producer", "Director", "Gaffer"
];

export const defaultPropertyLandscapeVideos: VideoItem[] = [
  { title: "83A Glen Iris Rd, Glen Iris", subtitle: "A-Z Real Estate - Luxury Listing", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "1 Calvin St, Hawthorn", subtitle: "A-Z Real Estate - Architectural Showcase", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "8 Mulgoa St, Brighton", subtitle: "Martello - Premium Residence", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "7A Captain St, Aspendale", subtitle: "Mak Realty - Coastal Excellence", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "49 Strathtulloh Cct", subtitle: "YPA - Modern Living", image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultPropertyVerticalReels: VideoItem[] = [
  { title: "A-Z Auction Campaign", subtitle: "High-energy social walkthrough", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", videoUrl: "" },
  { title: "Flynn Estate Agents", subtitle: "Auction day highlights", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80", videoUrl: "" },
  { title: "Ray White Auction", subtitle: "Premium social-first edit", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80", videoUrl: "" },
];

export const defaultPropertyTestimonials: VideoItem[] = [
  { title: "Tiffany Kalfoglou", description: "A polished sit-down testimonial designed to build agency trust and authority.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Megan Nedelkov", description: "Lead agent brand story capturing confidence, results, and market presence.", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultCorporateHighlightVideos: VideoItem[] = [
  { title: "Freestyle Kings", subtitle: "Global tour highlights and production.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Ladies Finance Club", subtitle: "Event recap and brand storytelling.", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Pie Face", subtitle: "Product launch and activation highlights.", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Wormburner", subtitle: "High-energy Recap for golf summit.", image: "https://images.unsplash.com/photo-1591604466107-ec97de5770a5?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultCorporateTestimonies: VideoItem[] = [
  { title: "Jordan Belfort Keynote", subtitle: "Push Peak Summit - Main Stage capture.", image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Executive Interview", subtitle: "Push Peak Summit - Polished Close Up.", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Founder Perspective", subtitle: "Push Peak Summit - Professional Mid Section.", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Strategic Vision", subtitle: "Push Peak Summit - Cinematic Side Profile.", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultCorporateProductions: VideoItem[] = [
  { title: "Ashurst Campaign", subtitle: "High-end corporate branded content.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Crown Towers", subtitle: "Premium hospitality brand film.", image: "https://images.unsplash.com/photo-1542314831-c6a4d27df08d?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Davroe Studio", subtitle: "Controlled visual production.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Ultra Australia", subtitle: "Large-scale festival production recap.", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultWeddingRealityTv: VideoItem[] = [
  { title: "Ann-Marie & Shanon", subtitle: "Reality TV style wedding teaser", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Lara & Jamal", subtitle: "High-energy reality wedding coverage", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Sara & Mostafa", subtitle: "Cinematic reality format story", image: "https://images.unsplash.com/photo-1532712938730-4e36c841ed24?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultWeddingHighlights: VideoItem[] = [
  { title: "Celeste & Calvin", subtitle: "Premium cinematic recap", image: "https://images.unsplash.com/photo-1583939002560-8d48a60f9ce9?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Ranveer & Api", subtitle: "Luxury pacing and storytelling", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Shabnam & Mehtab", subtitle: "Beautifully paced wedding narrative", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Sofia & Chris", subtitle: "Cinematic highlight storytelling", image: "https://images.unsplash.com/photo-1532712938730-4e36c841ed24?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultWeddingLongForm: VideoItem[] = [
  { title: "Adrian & Hani", subtitle: "Full wedding day coverage", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Sara & Mostafa", subtitle: "Long-form wedding film story", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Sediqa & Ali", subtitle: "Documentary style wedding edit", image: "https://images.unsplash.com/photo-1532712938730-4e36c841ed24?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Tom & Emily", subtitle: "Full feature wedding day film", image: "https://images.unsplash.com/photo-1583939002560-8d48a60f9ce9?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultHomeVideos: VideoItem[] = [
  { title: "Luxury Property Showcase", subtitle: "Landscape cinematic listing film", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Ashurst Corporate Story", subtitle: "Premium business production", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Wedding Highlight Film", subtitle: "Emotional cinematic storytelling", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
  { title: "Client Testimonial", subtitle: "Agency trust-building film", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80", videoUrl: "" },
];

export const defaultAboutReels: VideoItem[] = [
  { title: "Wedding BTS", subtitle: "Behind the scenes on a wedding day.", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80", videoUrl: "" },
  { title: "Corporate BTS", subtitle: "Capturing premium business content.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", videoUrl: "" },
  { title: "Property BTS", subtitle: "Filming luxury real estate campaigns.", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80", videoUrl: "" },
];

export const defaultAboutCrewPhotos: string[] = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
];

export const defaultTrustedLogos: string[] = [
  "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg", 
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", 
  "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg",
  "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
];

export const defaultWeddingPhotosList: string[] = [
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1532712938730-4e36c841ed24?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1583939002560-8d48a60f9ce9?auto=format&fit=crop&w=600&q=80",
];

export const defaultCorporatePhotoScrollA: string[] = [ "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80" ];
export const defaultCorporatePhotoScrollB: string[] = [ "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1542314831-c6a4d27df08d?auto=format&fit=crop&w=600&q=80" ];
export const defaultCorporatePhotoScrollC: string[] = [ "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80" ];

export const defaultFaqItems: string[] = [
  "What services do we offer?", "How much does a project cost?", "How far in advance should I book?",
  "Do you travel interstate or overseas?", "How long is the turnaround time?", "Can I request revisions?",
  "Do you provide raw footage?", "What is required on shoot day?", "How do payments work?", "How do I enquire or book?",
];

export const appData: AppData = {
  marqueeWords: defaultMarqueeWords,
  specialistOptions: defaultSpecialistOptions,
  propertyLandscapeVideos: defaultPropertyLandscapeVideos,
  propertyVerticalReels: defaultPropertyVerticalReels,
  propertyTestimonials: defaultPropertyTestimonials,
  corporateHighlightVideos: defaultCorporateHighlightVideos,
  corporateTestimonies: defaultCorporateTestimonies,
  corporateProductions: defaultCorporateProductions,
  weddingRealityTv: defaultWeddingRealityTv,
  weddingHighlights: defaultWeddingHighlights,
  weddingLongForm: defaultWeddingLongForm,
  homeVideos: defaultHomeVideos,
  aboutReels: defaultAboutReels,
  aboutCrewPhotos: defaultAboutCrewPhotos,
  trustedLogos: defaultTrustedLogos,
  weddingPhotosList: defaultWeddingPhotosList,
  corporatePhotoScrollA: defaultCorporatePhotoScrollA,
  corporatePhotoScrollB: defaultCorporatePhotoScrollB,
  corporatePhotoScrollC: defaultCorporatePhotoScrollC,
  faqItems: defaultFaqItems
};
