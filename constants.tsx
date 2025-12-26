
import { Album, Story } from './types.ts';

export const BRAND = {
  name: 'AK Brothers Photography',
  logo: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/94792149-d0b8-4e3e-b801-c62ef1297368-IMG_5256.PNG',
  heroBg: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
  phone: '07566075512',
  email: 'office.akbrothers@gmail.com', // Updated primary email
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
      image: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg'
    },
  ] as Story[],
  photobooks: [
    {
      id: 'the-eternal-vow',
      clientName: 'Siddharth & Ananya',
      date: 'FEBRUARY 2024',
      location: 'UDAIPUR',
      coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200',
      description: 'A symphony of traditions at the Lake Palace.',
      images: [],
      spreads: [
        { type: 'FULL', images: ['https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200'], caption: 'The First Glimpse' },
        { type: 'CLASSIC', images: ['https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200'], caption: 'Sacred Rituals' },
        { type: 'SPREAD', images: [
          'https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=1200',
          'https://images.unsplash.com/photo-1544120190-279fd0a22547?q=80&w=1200'
        ], caption: 'Two Souls, One Path' },
        { type: 'MOSAIC', images: [
          'https://images.unsplash.com/photo-1604017011836-739921773ee3?q=80&w=800',
          'https://images.unsplash.com/photo-1583939411023-1478317ad1f9?q=80&w=800',
          'https://images.unsplash.com/photo-1512100356132-db7f5c4e319a?q=80&w=800'
        ], caption: 'The Celebration' },
        { type: 'VERTICAL_FOCUS', images: [
          'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/eae86dfb-7c55-4691-9b9a-60b1677fb07e-005.jpg'
        ], caption: 'Royal Portraits' }
      ]
    },
    {
      id: 'heritage-union',
      clientName: 'Vikram & Ishani',
      date: 'DECEMBER 2023',
      location: 'BHOPAL',
      coverImage: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/97978b63-dbed-4fff-a61e-b60f5fd6eb57-69.jpg',
      description: 'Handcrafted memories from the heart of India.',
      spreads: [
        { type: 'FULL', images: ['https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/97978b63-dbed-4fff-a61e-b60f5fd6eb57-69.jpg'] },
        { type: 'SPREAD', images: [
          'https://images.unsplash.com/photo-1583939411023-1478317ad1f9?q=80&w=1200',
          'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg'
        ] }
      ]
    }
  ] as PhotobookAlbum[],
  preWeddings: [
    {
      id: 'love-in-paris',
      clientName: 'Rahul & Priya',
      description: 'A romantic escape to the streets of Paris. Capturing the essence of classic love against the Eiffel Tower and Parisian cafes.',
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
      description: 'An ethereal pre-wedding session amidst the golden dunes of Jaisalmer. A play of light, shadow, and timeless connection.',
      coverImage: 'https://images.unsplash.com/photo-1512100356132-db7f5c4e319a?q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1512100356132-db7f5c4e319a?q=80&w=1200',
        'https://images.unsplash.com/photo-1583939411023-1478317ad1f9?q=80&w=1200',
        'https://images.unsplash.com/photo-1604017011836-739921773ee3?q=80&w=1200',
        'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/eae86dfb-7c55-4691-9b9a-60b1677fb07e-005.jpg'
      ]
    },
    {
      id: 'modern-heritage',
      clientName: 'Amit & Sana',
      description: 'Blending contemporary style with the rich architectural heritage of the Gwalior Fort. A session defined by grandeur and intimacy.',
      coverImage: 'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
      images: [
        'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/f9cfc13f-a90b-45f1-b554-289482e6140a-88.jpg',
        'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/eae86dfb-7c55-4691-9b9a-60b1677fb07e-005.jpg',
        'https://acqlo-fff.s3.ap-south-1.amazonaws.com/user_uploads/97978b63-dbed-4fff-a61e-b60f5fd6eb57-69.jpg'
      ]
    }
  ] as Album[],
};
