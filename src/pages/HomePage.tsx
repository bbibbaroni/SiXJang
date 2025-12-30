import { useState } from 'react'
import Banner from '../components/Banner'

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
}

const busanMarkets: Market[] = [
  { id: 'jagalchi', name: '자갈치시장', district: '중구', productCount: 142 },
  { id: 'gukje', name: '국제시장', district: '중구', productCount: 98 },
  { id: 'bupyeong', name: '부평깡통시장', district: '중구', productCount: 87 },
  { id: 'seomyeon', name: '서면시장', district: '부산진구', productCount: 65 },
  { id: 'haeundae', name: '해운대전통시장', district: '해운대구', productCount: 73 },
  { id: 'gwangbok', name: '광복동먹자골목', district: '중구', productCount: 54 },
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

  let filteredProducts = sampleProducts

  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory)
  }

  if (selectedMarket !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.market === selectedMarket)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Banner />

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className="w-80 flex-shrink-0 space-y-6">
          {/* Busan Map & Market Selector */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-lg mb-4 text-gray-900 flex items-center gap-2">
              <span className="text-2xl">📍</span>
              부산 시장 선택
            </h3>

            {/* Simple Busan Map Illustration */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 mb-4 relative h-48 border-2 border-blue-200">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🗺️</div>
                  <p className="text-sm font-medium text-blue-900">부산광역시</p>
                  <p className="text-xs text-blue-700">{busanMarkets.length}개 시장</p>
                </div>
              </div>
              {/* Decorative map pins */}
              <div className="absolute top-8 left-12 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute top-16 right-16 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute bottom-12 left-20 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute bottom-16 right-12 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            </div>

            {/* Market List */}
            <div className="space-y-2">
              <button
                onClick={() => setSelectedMarket('all')}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                  selectedMarket === 'all'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="font-medium">전체 시장</div>
                <div className={`text-xs mt-1 ${selectedMarket === 'all' ? 'text-blue-100' : 'text-gray-500'}`}>
                  모든 상품 보기
                </div>
              </button>

              {busanMarkets.map((market) => (
                <button
                  key={market.id}
                  onClick={() => setSelectedMarket(market.name)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    selectedMarket === market.name
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{market.name}</div>
                      <div className={`text-xs mt-1 ${selectedMarket === market.name ? 'text-blue-100' : 'text-gray-500'}`}>
                        {market.district} · {market.productCount}개 상품
                      </div>
                    </div>
                    {selectedMarket === market.name && (
                      <span className="text-xl">✓</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-lg mb-4 text-gray-900">카테고리</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  전체상품
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('vegetables')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'vegetables'
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  채소/과일
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('meat')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'meat'
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  정육/수산
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('side-dish')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'side-dish'
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  반찬/김치
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('snacks')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'snacks'
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  간식/음료
                </button>
              </li>
            </ul>
          </div>
        </aside>

        {/* Main Product Grid */}
        <div className="flex-1">
          {/* Sort Options */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              전체 {filteredProducts.length}개 상품
            </h2>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:border-green-500 focus:outline-none text-gray-700"
            >
              <option value="popularity">인기순</option>
              <option value="latest">최신순</option>
              <option value="price-low">낮은 가격순</option>
              <option value="price-high">높은 가격순</option>
              <option value="review">리뷰 많은순</option>
            </select>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.isNew && (
                    <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                      NEW
                    </span>
                  )}
                  {product.discount && (
                    <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {product.discount}%
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="text-sm text-gray-500 mb-1">
                    {product.vendor} · {product.market}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                    <span className="text-sm text-gray-400">({product.reviews})</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        {product.originalPrice.toLocaleString()}원
                      </span>
                    )}
                    <span className="text-xl font-bold text-gray-900">
                      {product.price.toLocaleString()}원
                    </span>
                  </div>
                  <button className="w-full mt-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                    장바구니 담기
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
