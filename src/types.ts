export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: 'UserCheck' | 'FileText' | 'Search';
  highlights: string[];
}

export type GalleryCategory =
  | 'All'
  | 'Academy & Pitch'
  | 'Squads & Tournaments'
  | 'Scouting & Players'
  | 'Leadership';

export interface AcademyPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
  isUserUploaded?: boolean;
}

export interface MatchVideo {
  id: string;
  youtubeId: string;
  url: string;
  title: string;
  matchTag: string;
  channel: string;
  description: string;
}
