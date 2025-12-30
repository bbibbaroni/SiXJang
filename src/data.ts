export interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  vendor: string
  market: string
  category: string
  isNew?: boolean
  discount?: number
  rating: number
  reviews: number
}

export interface Market {
  id: string
  name: string
  district: string
  productCount: number
  x: number
  y: number
  lat: number
  lng: number
}

export const busanMarkets: Market[] = [
  {
    id: 'jagalchi',
    name: '자갈치시장',
    district: '중구',
    productCount: 142,
    x: 35,
    y: 70,
    lat: 35.0968,
    lng: 129.0306
  },
  {
    id: 'gukje',
    name: '국제시장',
    district: '중구',
    productCount: 98,
    x: 38,
    y: 68,
    lat: 35.0995,
    lng: 129.0293
  },
  {
    id: 'bupyeong',
    name: '부평깡통시장',
    district: '중구',
    productCount: 87,
    x: 40,
    y: 66,
    lat: 35.1014,
    lng: 129.0303
  },
  {
    id: 'seomyeon',
    name: '서면시장',
    district: '부산진구',
    productCount: 65,
    x: 55,
    y: 55,
    lat: 35.1579,
    lng: 129.0594
  },
  {
    id: 'haeundae',
    name: '해운대전통시장',
    district: '해운대구',
    productCount: 73,
    x: 75,
    y: 45,
    lat: 35.1630,
    lng: 129.1635
  },
  {
    id: 'gwangbok',
    name: '광복동먹자골목',
    district: '중구',
    productCount: 54,
    x: 37,
    y: 72,
    lat: 35.0995,
    lng: 129.0323
  },
]

export const sampleProducts: Product[] = [
  {
    id: 1,
    name: '부산 갓김치 1kg',
    price: 12900,
    originalPrice: 15900,
    image: 'https://images.unsplash.com/photo-1583483425010-c566431a7710?w=400',
    vendor: '할매손맛',
    market: '자갈치시장',
    category: 'side-dish',
    isNew: true,
    discount: 19,
    rating: 4.9,
    reviews: 523
  },
  {
    id: 2,
    name: '자갈치 활고등어 5마리',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400',
    vendor: '바다수산',
    market: '자갈치시장',
    category: 'meat',
    rating: 4.8,
    reviews: 342
  },
  {
    id: 3,
    name: '국내산 돼지갈비 1kg',
    price: 18900,
    originalPrice: 22000,
    image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400',
    vendor: '명품정육점',
    market: '국제시장',
    category: 'meat',
    discount: 14,
    rating: 4.7,
    reviews: 234
  },
  {
    id: 4,
    name: '싱싱 멸치 500g',
    price: 8900,
    image: 'https://images.unsplash.com/photo-1534943441045-1c4e0c0d2524?w=400',
    vendor: '건어물천국',
    market: '부평깡통시장',
    category: 'meat',
    isNew: true,
    rating: 4.6,
    reviews: 189
  },
  {
    id: 5,
    name: '기장 대저토마토 2kg',
    price: 14500,
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400',
    vendor: '기장농협',
    market: '해운대전통시장',
    category: 'vegetables',
    rating: 4.9,
    reviews: 421
  },
  {
    id: 6,
    name: '밀면 세트 (4인분)',
    price: 13000,
    originalPrice: 16000,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
    vendor: '부산밀면',
    market: '서면시장',
    category: 'snacks',
    discount: 19,
    rating: 4.8,
    reviews: 567
  },
  {
    id: 7,
    name: '신선 시금치 1단',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
    vendor: '채소마을',
    market: '서면시장',
    category: 'vegetables',
    rating: 4.5,
    reviews: 156
  },
  {
    id: 8,
    name: '손질 오징어 10마리',
    price: 19900,
    originalPrice: 25000,
    image: 'https://images.unsplash.com/photo-1608159610312-d8b7cdcc3d1b?w=400',
    vendor: '부산수산',
    market:. '자갈치시장',
    category: 'meat',
    discount: 20,
    rating: 4.7,
    reviews: 278
  },
]
