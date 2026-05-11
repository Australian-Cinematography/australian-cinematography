const WP_API_URL = process.env.NEXT_PUBLIC_WP_URL || '[https://your-wordpress-site.com/wp-json/wp/v2](https://your-wordpress-site.com/wp-json/wp/v2)';

// Helper function to fetch from WP with error handling and fallbacks
async function fetchWP(endpoint: string, fallbackData: any) {
  try {
    const res = await fetch(`${WP_API_URL}/${endpoint}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('WP API Error');
    return await res.json();
  } catch (error) {
    console.warn(`Failed to fetch ${endpoint}. Using fallback data.`);
    return fallbackData;
  }
}

export async function getMarqueeWords() {
  return await fetchWP('marquee', ["Professional", "Punctual", "Prestige"]);
}

export async function getSpecialistOptions() {
  return ["Photographer", "Videographer", "Drone Pilot", "Editor", "Producer", "Director", "Gaffer"];
}

export async function getHomeData() {
  const fallback = {
    videos: [
      { title: "Luxury Property Showcase", subtitle: "Landscape cinematic listing film", image: "[https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80](https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80)" },
      { title: "Agent Brand Reel", subtitle: "Vertical social-first introduction", image: "[https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1400&q=80](https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1400&q=80)" },
      { title: "Corporate Brand Story", subtitle: "Premium business video campaign", image: "[https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80](https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80)" },
      { title: "Wedding Highlight Film", subtitle: "Emotional cinematic storytelling", image: "[https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80](https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80)" },
    ]
  };
  return await fetchWP('pages?slug=home&_fields=acf', fallback);
}

export async function getPropertyData() {
  const fallback = {
    landscape: [
      { name: "18 Milton Street, Armadale", type: "Luxury Residence", image: "[https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80](https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80)" },
      { name: "The Brighton Waterfront", type: "Architectural Showcase", image: "[https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80](https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80)" },
      { name: "Parkview Estate", type: "Premium Listing Film", image: "[https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80)" },
    ],
    vertical: [
      { title: "Agent Walkthrough Reel", subtitle: "Personal brand led property reel", image: "[https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=900&q=80)" },
      { title: "Auction Campaign Reel", subtitle: "Fast-paced social-first edit", image: "[https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80)" },
      { title: "Meet The Agent", subtitle: "Trust-building vertical video", image: "[https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80)" },
    ],
    testimonials: [
      { title: "Director Testimonial", description: "A polished landscape sit-down testimonial designed to build trust and authority for the agency.", image: "[https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80](https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80)" },
      { title: "Lead Agent Story", description: "A premium client-facing testimonial capturing confidence, results and brand presence.", image: "[https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1600&q=80](https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1600&q=80)" },
    ]
  };
  return await fetchWP('pages?slug=property&_fields=acf', fallback);
}

export async function getCorporateData() {
  const fallback = {
    highlights: [
      { title: "Launch Recap", subtitle: "Fast-paced launch and activation highlights.", image: "[https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80)" },
      { title: "Brand Event Film", subtitle: "Premium event storytelling for corporate brands.", image: "[https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80)" },
    ],
    testimonies: [
      { title: "Founder Interview", subtitle: "Premium sit-down brand testimony.", image: "[https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80)" },
      { title: "Client Story", subtitle: "Trust-building client experience video.", image: "[https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1200&q=80)" },
    ],
    productions: [
      { title: "Commercial Production", subtitle: "High-end branded production campaign.", image: "[https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80)" },
      { title: "Podcast Set Production", subtitle: "Multi-camera conversation content.", image: "[https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80)" },
    ],
    photoScrollA: ["[https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80)"],
    photoScrollB: ["[https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=900&q=80)"],
    photoScrollC: ["[https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80)"]
  };
  return await fetchWP('pages?slug=corporate&_fields=acf', fallback);
}

export async function getWeddingData() {
  const fallback = {
    realityTv: [
      { title: "Reality TV Teaser", subtitle: "Fast-cut drama, reactions and behind-the-scenes emotion.", image: "[https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80)" },
      { title: "Bridal Party Energy", subtitle: "Playful reality-style storytelling with personality.", image: "[https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80)" },
    ],
    highlights: [
      { title: "Wedding Highlights Film", subtitle: "A premium cinematic recap of the full day.", image: "[https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80)" },
      { title: "Editorial Highlights", subtitle: "Luxury pacing and emotional storytelling.", image: "[https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80)" },
    ],
    longForm: [
      { title: "Full Ceremony Film", subtitle: "Long-form wedding coverage with clean storytelling.", image: "[https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80)" },
      { title: "Full Reception Edit", subtitle: "From entrances to speeches and dance floor moments.", image: "[https://images.unsplash.com/photo-1522674162640-7464369cbff1?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1522674162640-7464369cbff1?auto=format&fit=crop&w=1200&q=80)" },
    ],
    photos: ["[https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80)", "[https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80)"]
  };
  return await fetchWP('pages?slug=weddings&_fields=acf', fallback);
}

export async function getAboutData() {
  const fallback = {
    crewPhotos: [
      "[https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80)",
      "[https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80)",
    ],
    reels: [
      { title: "Wedding BTS", subtitle: "Behind the scenes on a wedding day.", image: "[https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80)" },
      { title: "Corporate BTS", subtitle: "Capturing premium business content.", image: "[https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80](https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80)" },
    ]
  };
  return await fetchWP('pages?slug=about&_fields=acf', fallback);
}

export async function getFaqItems() {
  return await fetchWP('faq', [
    "What services do we offer?", "How much does a project cost?", "How far in advance should I book?",
    "Do you travel interstate or overseas?", "How long is the turnaround time?", "Can I request revisions?",
  ]);
}
