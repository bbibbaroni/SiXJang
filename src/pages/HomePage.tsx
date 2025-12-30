import { useState } from 'react'
import Banner from '../components/Banner'
import KakaoBusanMap from '../components/KakaoBusanMap'
import MarketDayCalendar from '../components/MarketDayCalendar'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'

interface Product {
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

interface Market {
  id: string
  name: string
  district: string
  productCount: number
  x: number
  y: number
  lat: number
  lng: number
}

const busanMarkets: Market[] = [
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

const sampleProducts: Product[] = [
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
    market: '자갈치시장',
    category: 'meat',
    discount: 20,
    rating: 4.7,
    reviews: 278
  },
]

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedMarket, setSelectedMarket] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('popularity')
  const [hoveredMarket, setHoveredMarket] = useState<string | null>(null)

  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  let filteredProducts = [...sampleProducts]

  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory)
  }

  if (selectedMarket !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.market === selectedMarket)
  }

  // 정렬 로직
  filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case 'popularity':
        return b.rating - a.rating
      case 'latest':
        return b.id - a.id
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'review':
        return b.reviews - a.reviews
      default:
        return 0
    }
  })

  return (
    <div className="w-full">
      <div className="px-4 py-6 max-w-7xl mx-auto">
        <Banner />
      </div>

      <div className="px-4 max-w-7xl mx-auto grid grid-cols-1 gap-6 lg:grid-cols-[20rem,minmax(0,1fr)] xl:grid-cols-[22rem,minmax(0,1fr)] lg:gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="space-y-4">
          {/* Busan Map & Market Selector */}
          <div className="bg-white rounded-2xl shadow-md p-4 border border-gray-100">
            <h3 className="font-bold text-lg mb-3 text-gray-900 flex items-center gap-2">
              <span className="text-xl">📍</span>
              부산 시장 선택
            </h3>

            {/* Kakao Maps - Busan Interactive Map */}
            <div className="mb-4">
              <KakaoBusanMap
                markets={busanMarkets}
                selectedMarket={selectedMarket}
                hoveredMarket={hoveredMarket}
                onMarketClick={setSelectedMarket}
              />
            </div>

            {/* Market List */}
            <div className="space-y-2">
              <button
                onClick={() => setSelectedMarket('all')}
                className={`w-full text-left px-4 py-3.5 rounded-xl transition-all duration-200 ${
                  selectedMarket === 'all'
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-[1.02]'
                    : 'bg-gray-50 text-gray-700 hover:bg-blue-50 hover:shadow-sm'
                }`}
              >
                <div className="font-bold">전체 시장</div>
                <div className={`text-xs mt-1 ${selectedMarket === 'all' ? 'text-blue-100' : 'text-gray-500'}`}>
                  모든 상품 보기
                </div>
              </button>

              {busanMarkets.map((market) => (
                <button
                  key={market.id}
                  onClick={() => setSelectedMarket(market.name)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all duration-200 ${
                    selectedMarket === market.name
                      ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-[1.02]'
                      : 'bg-gray-50 text-gray-700 hover:bg-blue-50 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold">{market.name}</div>
                      <div className={`text-xs mt-1 ${selectedMarket === market.name ? 'text-blue-100' : 'text-gray-500'}`}>
                        {market.district} · {market.productCount}개 상품
                      </div>
                    </div>
                    {selectedMarket === market.name && (
                      <span className="text-xl animate-pulse">✓</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="bg-white rounded-2xl shadow-md p-4 border border-gray-100">
            <h3 className="font-bold text-lg mb-3 text-gray-900">카테고리</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                    selectedCategory === 'all'
                      ? 'bg-blue-100 text-blue-700 font-bold shadow-sm'
                      : 'text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  🏪 전체상품
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('vegetables')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                    selectedCategory === 'vegetables'
                      ? 'bg-blue-100 text-blue-700 font-bold shadow-sm'
                      : 'text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  🥬 채소/과일
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('meat')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                    selectedCategory === 'meat'
                      ? 'bg-blue-100 text-blue-700 font-bold shadow-sm'
                      : 'text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  🐟 정육/수산
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('side-dish')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                    selectedCategory === 'side-dish'
                      ? 'bg-blue-100 text-blue-700 font-bold shadow-sm'
                      : 'text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  🥘 반찬/김치
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('snacks')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                    selectedCategory === 'snacks'
                      ? 'bg-blue-100 text-blue-700 font-bold shadow-sm'
                      : 'text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  🍱 간식/음료
                </button>
              </li>
            </ul>
          </div>

          {/* Market Day Calendar */}
          <div className="bg-white rounded-2xl shadow-md p-4 border border-gray-100">
            <h3 className="font-bold text-lg mb-3 text-gray-900">시장 휴무일 캘린더</h3>
            <MarketDayCalendar />
          </div>
        </aside>

        {/* Main Product Grid */}
        <div className="lg:col-start-2 lg:col-span-1 w-full">
          {/* Top Section with Sort and Calendar */}
          <div className="flex flex-col gap-4 mb-6 lg:flex-row lg:items-center">
            <div className="flex-1 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                전체 {filteredProducts.length}개 상품
              </h2>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-5 py-2.5 pr-10 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none text-gray-700 bg-white cursor-pointer hover:border-gray-300 shadow-sm font-medium"
                >
                  <option value="popularity">⭐ 인기순</option>
                  <option value="latest">🆕 최신순</option>
                  <option value="price-low">💰 낮은 가격순</option>
                  <option value="price-high">💎 높은 가격순</option>
                  <option value="review">💬 리뷰 많은순</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredMarket(product.market)}
                onMouseLeave={() => setHoveredMarket(null)}
                className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100 hover:border-blue-200"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.isNew && (
                    <span className="absolute top-3 left-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                      NEW
                    </span>
                  )}
                  {product.discount && (
                    <span className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                      {product.discount}%
                    </span>
                  )}

                  {/* 찜하기 버튼 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleWishlist({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        vendor: product.vendor,
                        market: product.market,
                      })
                    }}
                    className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 ${
                      isInWishlist(product.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
                    }`}
                  >
                    <svg className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
                <div className="p-5">
                  <div className="text-sm text-gray-500 mb-2 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    {product.vendor} · {product.market}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-3 line-clamp-2 text-lg leading-snug">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="text-yellow-400 text-lg">★</span>
                    <span className="text-sm font-bold text-gray-800">{product.rating}</span>
                    <span className="text-sm text-gray-400">({product.reviews.toLocaleString()})</span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-4">
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        {product.originalPrice.toLocaleString()}원
                      </span>
                    )}
                    <span className="text-2xl font-bold text-gray-900">
                      {product.price.toLocaleString()}
                      <span className="text-base font-medium text-gray-600">원</span>
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        vendor: product.vendor,
                        market: product.market,
                      })
                    }}
                    className="w-full mt-2 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-bold shadow-md hover:shadow-lg group"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5 group-hover:scale-110 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="leading-none">장바구니 담기</span>
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
