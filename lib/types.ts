export interface VideoItem {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  videoUrl: string;
}

export interface AppData {
  marqueeWords: string[];
  specialistOptions: string[];
  propertyLandscapeVideos: VideoItem[];
  propertyVerticalReels: VideoItem[];
  propertyTestimonials: VideoItem[];
  corporateHighlightVideos: VideoItem[];
  corporateTestimonies: VideoItem[];
  corporateProductions: VideoItem[];
  weddingRealityTv: VideoItem[];
  weddingHighlights: VideoItem[];
  weddingLongForm: VideoItem[];
  homeVideos: VideoItem[];
  aboutReels: VideoItem[];
  aboutCrewPhotos: string[];
  trustedLogos: string[];
  weddingPhotosList: string[];
  corporatePhotoScrollA: string[];
  corporatePhotoScrollB: string[];
  corporatePhotoScrollC: string[];
  faqItems: string[];
}

export interface IconProps { 
  className?: string; 
}
