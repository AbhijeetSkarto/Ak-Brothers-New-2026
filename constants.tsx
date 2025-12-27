
import { Album, Story } from './types.ts';

export const BRAND = {
  name: 'AK Brothers Photography',
  logo: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/94792149-d0b8-4e3e-b801-c62ef1297368-IMG_5256.PNG',
  heroBg: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
  phone: '7566075512',
  email: 'aakashbatham19@gmail.com',
  instagram: 'https://www.instagram.com/ak_brothers_photography?igsh=dHk1a2hudW81NWN3',
  youtube: 'https://www.youtube.com/@akbrothersphotographytaswe2122',
  youtubeChannelId: 'UCv6G1mE_E1MvUfU7uI5f1RA',
  address: 'House no 78 Bhavani Dham, Phase-2, Ayodhya Bypass Road, Narela Shankri, Bhopal',
};

export const WHATSAPP_NUMBER = '917566075512';

export const NAV_SECTIONS = [
  { name: 'Stories', path: '/stories' },
  { name: 'Portraits', path: '/images' },
  { name: 'Films', path: '/films' },
  { name: 'Photobooks', path: '/photobooks' },
  { name: 'Pre-Weddings', path: '/pre-weddings' },
];

export interface PhotobookSpread {
  type: 'FULL' | 'SPREAD' | 'MOSAIC' | 'CLASSIC' | 'VERTICAL_FOCUS';
  images: string[];
  caption?: string;
}

export interface PhotobookAlbum extends Album {
  date?: string;
  location?: string;
  spreads: PhotobookSpread[];
}

export const GALLERY_DATABASE = {
  portraits: [
    'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
    'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/eae86dfb-7c55-4691-9b9a-60b1677fb07e-005.jpg',
    'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/97978b63-dbed-4fff-a61e-b60f5fd6eb57-69.jpg',
    'https://images.unsplash.com/photo-1512100356132-db7f5c4e319a?q=80&w=1200',
    'https://images.unsplash.com/photo-1583939411023-1478317ad1f9?q=80&w=1200',
    'https://images.unsplash.com/photo-1604017011836-739921773ee3?q=80&w=1200',
  ],
  stories: [
    {
      id: 'story-1',
      clientName: 'ARJUN & MEERA',
      location: 'Noor-Us-Sabah Palace, Bhopal',
      description: 'An elegant union reflecting royal heritage. A story of serendipity, chemistry, and connection captured in the heart of Bhopal.',
      image: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
      images: []
    },
    {
      id: 'story-2',
      clientName: 'ROHAN & ISHANI',
      location: 'Jehan Numa Palace, Bhopal',
      description: 'A modern tale within historic walls. Celebrating the blend of contemporary love and timeless architecture.',
      image: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/eae86dfb-7c55-4691-9b9a-60b1677fb07e-005.jpg',
      images: []
    }
  ] as Story[],
  photobooks: [
    {
      id: 'eternal-vow',
      clientName: 'Siddharth & Ananya',
      date: 'FEB 2024',
      location: 'UDAIPUR',
      coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200',
      description: 'Fine Art Wedding',
      spreads: []
    },
    {
      id: 'heritage-union',
      clientName: 'Vikram & Ishani',
      date: 'DEC 2023',
      location: 'BHOPAL',
      coverImage: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/97978b63-dbed-4fff-a61e-b60f5fd6eb57-69.jpg',
      description: 'Traditional Heritage',
      spreads: []
    },
    {
      id: 'coastal-soul',
      clientName: 'Rahul & Priya',
      date: 'OCT 2023',
      location: 'GOA',
      coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200',
      description: 'Destination Travel',
      spreads: []
    },
    {
      id: 'royal-vows',
      clientName: 'Amit & Sana',
      date: 'JAN 2024',
      location: 'JAIPUR',
      coverImage: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
      description: 'Luxury Editorial',
      spreads: []
    }
  ] as PhotobookAlbum[],
  preWeddings: [
    {
      id: 'love-in-paris',
      clientName: 'Rahul & Priya',
      description: 'Artistic Pre-Wedding Session',
      coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200',
        'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200',
        'https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=1200',
        'https://images.unsplash.com/photo-1544120190-279fd0a22547?q=80&w=1200',
        'https://images.unsplash.com/photo-1583939411023-1478317ad1f9?q=80&w=1200',
        'https://images.unsplash.com/photo-1604017011836-739921773ee3?q=80&w=1200'
      ]
    },
    {
      id: 'desert-mirage',
      clientName: 'Sohan & Megha',
      description: 'Golden Hour Story',
      coverImage: 'https://images.unsplash.com/photo-1512100356132-db7f5c4e319a?q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1512100356132-db7f5c4e319a?q=80&w=1200',
        'https://images.unsplash.com/photo-1583939411023-1478317ad1f9?q=80&w=1200',
        'https://images.unsplash.com/photo-1604017011836-739921773ee3?q=80&w=1200'
      ]
    },
    {
      id: 'modern-heritage',
      clientName: 'Amit & Sana',
      description: 'Minimalist Architecture',
      coverImage: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
      images: [
        'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
        'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/eae86dfb-7c55-4691-9b9a-60b1677fb07e-005.jpg'
      ]
    }
  ] as Album[],
};
