export interface CollectionItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string;
  image: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  badge: string;
  quote: string;
}

export interface BranchItem {
  name: string;
  tag: string;
  address: string;
  hours: string;
  phone: string;
}

export const STORE_CONTACT = {
  brandName: 'Sri Gayatri',
  brandFull: 'Sri Gayatri Pooja Stores',
  teluguName: 'శ్రీ గాయత్రి పూజా స్టోర్స్',
  phoneDisplay: '+91 97017 02827',
  phoneHref: 'tel:+919701702827',
  whatsappHref:
    'https://wa.me/919701702827?text=Namaskaram%2C%20I%20would%20like%20to%20enquire%20about%20pooja%20essentials%20at%20Sri%20Gayatri%20Pooja%20Stores.',
  email: 'storessrigayatripooja@gmail.com',
  established: 'Since 2013',
  socials: {
    instagram: 'https://www.instagram.com/sri_gayatri_pooja_stores/',
    youtube: 'https://www.youtube.com/@Srigayatripoojastores',
    facebook: 'https://www.facebook.com/srigayatripoojastores/',
  },
};

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'samagri',
    index: '01',
    title: 'Pooja & Homam Samagri',
    subtitle: 'Daily worship & sacred fire rituals',
    items: 'Pure camphor, loban dhoop, kumkum, haldi, samagri kits & oils',
    image: '/images/collection-samagri.jpg',
  },
  {
    id: 'brass',
    index: '02',
    title: 'Brass & Copperware',
    subtitle: 'Heirloom temple lamps & vessels',
    items: 'Standing deepams, kalashams, bells, idols & custom door handles',
    image: '/images/collection-brass.jpg',
  },
  {
    id: 'tanjore',
    index: '03',
    title: 'Tanjore & Deity Art',
    subtitle: 'Gold-foil frames & mandir decor',
    items: 'Traditional Tanjore paintings, framed deities & pooja room accents',
    image: '/images/collection-tanjore.jpg',
  },
  {
    id: 'marriage',
    index: '04',
    title: 'Marriage & Ramraj Dhotis',
    subtitle: 'Auspicious wedding bundles',
    items: 'Ramraj dhotis, pattu sets, marriage pooja kits & fresh garlands',
    image: '/images/collection-marriage.jpg',
  },
  {
    id: 'silver',
    index: '05',
    title: 'German Silver & Gifting',
    subtitle: 'Festive & return gift hampers',
    items: 'Nakshi thalis, kumkum bharani, Diwali & wedding return gifts',
    image: '/images/collection-silver.jpg',
  },
  {
    id: 'wholesale',
    index: '06',
    title: 'Wholesale & Temple Supply',
    subtitle: 'Bulk packs at honest prices',
    items: 'Bulk samagri sacks, temple supplies & festival event orders',
    image: '/images/story-shelves.jpg',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'guru007322',
    badge: 'Local Guide · KPHB',
    quote:
      'One of the oldest pooja stores in KPHB Colony. You will get all pooja samagri items A to Z at affordable prices.',
  },
  {
    id: 'rev-2',
    author: 'Venu Korrapati',
    badge: 'Verified Visitor',
    quote:
      'Excellent customer service, a great variety of products, and reasonable prices. Everything is well organised and staff are welcoming.',
  },
  {
    id: 'rev-3',
    author: 'Prasanna Gowda AY',
    badge: 'Local Guide',
    quote:
      'Excellent response and good quality products maintained consistently. I always visit this shop and refer friends and relatives.',
  },
];

export const BRANCHES: BranchItem[] = [
  {
    name: 'Old Shop · Dharmareddy Colony',
    tag: 'Retail & Wholesale',
    address: 'LIG-73, Opp. MRO Office, KPHB Colony, Kukatpally, Hyderabad 500072',
    hours: '9:00 AM – 10:00 PM (Daily)',
    phone: '+91 97017 02827',
  },
  {
    name: 'Main Branch · Opp. JNTU Gate',
    tag: 'Flagship Store',
    address: 'MIG-48, Beside ICICI Bank, Dharmareddy Colony Phase I, KPHB, Hyderabad 500072',
    hours: '9:00 AM – 9:30 PM (Daily)',
    phone: '+91 97017 02827',
  },
  {
    name: 'Pooja Room Experience Centre',
    tag: 'Custom Mandir & Decor',
    address: 'Laxmi Residency, Shop No. 9A, Madinaguda, Hyderabad',
    hours: 'By Appointment & Walk-in',
    phone: '+91 97017 02827',
  },
];
