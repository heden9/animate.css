export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  material: string;
  size: string;
  isNewRelease: boolean;
  isTrending: boolean;
  category: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  content: string;
  rating: number;
  date: string;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'labubu-001',
    name: 'THE MONSTERS - Have a Seat Vinyl Plush Blind Box',
    price: 99,
    description: 'The latest series of Labubu plush toys. Each box contains a random figure from the "Have a Seat" collection. Soft, huggable, and perfectly detailed with KAWS-inspired street culture elements.',
    images: [
      'https://images.unsplash.com/photo-1608889175123-8ee362201f81?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1608889175250-c3b0c1667d3a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?auto=format&fit=crop&q=80&w=800'
    ],
    material: 'PVC/Polyester',
    size: '15cm',
    isNewRelease: true,
    isTrending: true,
    category: 'Blind Box'
  },
  {
    id: 'labubu-002',
    name: 'THE MONSTERS x KAWS Special Edition',
    price: 299,
    description: 'A rare collaboration piece featuring the iconic Labubu monster with distinct KAWS cross-eye elements. A must-have for serious collectors.',
    images: [
      'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=800&grayscale',
      'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=800&blur=10'
    ],
    material: 'Vinyl',
    size: '28cm',
    isNewRelease: false,
    isTrending: true,
    category: 'Figure'
  },
  {
    id: 'labubu-003',
    name: 'Labubu Macaron Series',
    price: 89,
    description: 'Sweet and pastel. The Macaron series brings a softer touch to the mischievous Labubu monsters.',
    images: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800&grayscale',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800&blur=10'
    ],
    material: 'PVC/ABS',
    size: '10cm',
    isNewRelease: true,
    isTrending: false,
    category: 'Blind Box'
  },
  {
    id: 'labubu-004',
    name: 'THE MONSTERS - Space Adventure',
    price: 129,
    description: 'Labubu exploring the cosmos. Features metallic paint and translucent helmet parts.',
    images: [
      'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?auto=format&fit=crop&q=80&w=800&grayscale',
      'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?auto=format&fit=crop&q=80&w=800&blur=10'
    ],
    material: 'PVC/ABS',
    size: '12cm',
    isNewRelease: false,
    isTrending: true,
    category: 'Figure'
  },
  {
    id: 'labubu-005',
    name: 'Labubu Fall in Wild Series',
    price: 79,
    description: 'Autumn themed Labubu figures with earthy tones and cozy vibes.',
    images: [
      'https://images.unsplash.com/photo-1550258162-811cce4059cb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1550258162-811cce4059cb?auto=format&fit=crop&q=80&w=800&grayscale',
      'https://images.unsplash.com/photo-1550258162-811cce4059cb?auto=format&fit=crop&q=80&w=800&blur=10'
    ],
    material: 'PVC',
    size: '9cm',
    isNewRelease: false,
    isTrending: false,
    category: 'Blind Box'
  },
  {
    id: 'labubu-006',
    name: 'THE MONSTERS - Almost Hidden',
    price: 159,
    description: 'A large scale figure featuring Labubu in urban streetwear.',
    images: [
      'https://images.unsplash.com/photo-1580477371194-4593e3c7c6cb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1580477371194-4593e3c7c6cb?auto=format&fit=crop&q=80&w=800&grayscale',
      'https://images.unsplash.com/photo-1580477371194-4593e3c7c6cb?auto=format&fit=crop&q=80&w=800&blur=10'
    ],
    material: 'Vinyl',
    size: '20cm',
    isNewRelease: true,
    isTrending: true,
    category: 'Figure'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-001',
    productId: 'labubu-001',
    userName: 'huke.hk',
    content: 'The texture is incredibly soft. A great addition to my Pop Mart collection.',
    rating: 5,
    date: '2023-10-12'
  },
  {
    id: 'rev-002',
    productId: 'labubu-001',
    userName: 'Alex C.',
    content: 'Love the subtle KAWS vibes in the design. Packaging was pristine.',
    rating: 5,
    date: '2023-10-10'
  },
  {
    id: 'rev-003',
    productId: 'labubu-002',
    userName: 'Collector99',
    content: 'Worth every penny. The matte finish is gorgeous.',
    rating: 5,
    date: '2023-09-28'
  }
];
