
export interface Album {
  id: string;
  clientName: string;
  coverImage: string;
  description?: string;
  images: string[];
}

export interface Story {
  id: string;
  clientName: string;
  location?: string;
  description: string;
  image: string; // Featured cover image
  images?: string[]; // Collection of secondary images
}

export interface FilmItem {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  type: 'youtube' | 'drive';
}
