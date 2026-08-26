export interface Track {
  id: string;
  title: string;
  producer: string;
  bpm: number;
  duration: string;
  tags: string[];
  price: number;
  plays: string;
  isNew?: boolean;
  artwork?: string;
  isHighQuality?: boolean;
  audioUrl?: string;
  zipUrl?: string;
}

export interface Collection {
  id: string;
  name: string;
  label: string;
}

export interface Pack {
  id: string;
  name: string;
  trackCount: number;
  price: number;
  color: string;
  coverImage?: string;
  fileUrl?: string;
}

export interface BeatBundle {
  id: string;
  name: string;
  price: number;
  packIds: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  buttonText: string;
}
