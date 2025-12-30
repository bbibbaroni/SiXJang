import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Map, MapMarker } from 'react-kakao-maps-sdk'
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
  discount?: number
  rating: number
  reviews: number
  isNew?: boolean
  description?: string
  lat: number
  lng: number
}

const sampleProducts: Product[] = [
  {
    id: 1,
    name: '부산 갓김치 1kg',
    price: 12900,
    originalPrice: 15900,
    image: 'https://images.unsplash.com/photo-1580870069867-74c57ee60d19?w=400',
    vendor: '김씨네 반찬',
    market: '자갈치시장',
    category: 'side-dish',
    discount: 19,
    rating: 4.8,
    reviews: 342,
    isNew: true,
    description: '부산 자갈치 시장에서 직접 담근 신선한 갓김치입니다. 매콤하고 시원한 맛이 일품이며, 100% 국내산 재료만을 사용했습니다.',
    lat: 35.0968,
    lng: 129.0306,
  },
]

const marketLocations: Record<string, { lat: number; lng: number }> = {
  '자갈치시장': { lat: 35.0968, lng: 129.0306 },
  '국제시장': { lat: 35.0995, lng: 129.0293 },
  '부평깡통시장': { lat: 35.1014, lng: 129.0303 },
  '서면시장': { lat: 35.1579, lng: 129.0594 },
  '해운대전통시장': { lat: 35.1630, lng: 129.1635 },
  '광복동먹자골목': { lat: 35.0995, lng: 129.0323 },
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  const product = sampleProducts.find(p => p.id === Number(id)) || sampleProducts[0]
  const location = marketLocations[product.market] || { lat: 35.1796, lng: 129.0756 }

  const priceAnalysis = {
    lowest: 9900,
    average: 13500,
    highest: 18900,
    current: product.price,
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        vendor: product.vendor,
        market: product.market,
      })
    }
    alert(`${product.name} ${quantity}개가 장바구니에 담겼습니다!`)
  }

  const handleToggleWishlist = () => {
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      vendor: product.vendor,
      market: product.market,
    })
  }

  const getPricePosition = () => {
    const range = priceAnalysis.highest - priceAnalysis.lowest
    const position = ((product.price - priceAnalysis.lowest) / range) * 100
    return Math.min(Math.max(position, 0), 100)
  }

  const apiKey = import.meta.env.VITE_KAKAO_MAP_API_KEY

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="font-medium">뒤로가기</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
          <div className="relative aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-full">
                NEW
              </span>
            )}
            {product.discount && (
              <span className="absolute top-4 right-4 bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-full">
                {product.discount}% 할인
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="bg-white rounded-2xl shadow-lg p-8 flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-sm text-blue-600 font-semibold">{product.market}</span>
                <h1 className="text-3xl font-bold text-gray-900 mt-2">{product.name}</h1>
              </div>
              <button
                onClick={handleToggleWishlist}
                className={`p-3 rounded-full transition-all ${
                  isInWishlist(product.id)
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'
                }`}
              >
                <svg className="w-6 h-6" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                <span className="text-yellow-400 text-xl">★</span>
                <span className="text-lg font-bold text-gray-800">{product.rating}</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-600">리뷰 {product.reviews.toLocaleString()}개</span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    {product.originalPrice.toLocaleString()}원
                  </span>
                )}
                <span className="text-4xl font-bold text-blue-600">
                  {product.price.toLocaleString()}원
                </span>
              </div>
            </div>

            <div className="border-t border-b border-gray-200 py-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">판매자: <strong>{product.vendor}</strong></span>
              </div>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">수량</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-blue-500 hover:text-blue-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 h-10 text-center border-2 border-gray-300 rounded-lg font-semibold focus:border-blue-500 focus:outline-none"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-blue-500 hover:text-blue-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-bold text-lg shadow-lg hover:shadow-xl"
              >
                장바구니 담기
              </button>
              <button className="flex-1 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all font-bold text-lg shadow-lg hover:shadow-xl">
                바로 구매
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            시장 위치
          </h2>

          {apiKey ? (
            <div className="h-80 rounded-xl overflow-hidden border-2 border-gray-200">
              <Map
                center={location}
                level={3}
                style={{ width: '100%', height: '100%' }}
              >
                <MapMarker
                  position={location}
                  image={{
                    src: 'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_red.png',
                    size: { width: 48, height: 56 }
                  }}
                />
              </Map>
            </div>
          ) : (
            <div className="h-80 rounded-xl bg-blue-50 border-2 border-blue-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-3">📍</div>
                <p className="text-blue-900 font-semibold">{product.market}</p>
                <p className="text-blue-700 text-sm mt-1">부산광역시</p>
              </div>
            </div>
          )}

          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong className="text-blue-900">{product.market}</strong>에서 판매중
            </p>
            <p className="text-xs text-gray-600 mt-1">판매자: {product.vendor}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            가격대 분석
          </h2>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">시장 가격 비교</span>
                <span className="text-sm text-blue-600 font-bold">현재 상품</span>
              </div>

              <div className="relative h-12 bg-gradient-to-r from-green-100 via-yellow-100 to-red-100 rounded-lg overflow-hidden">
                <div
                  className="absolute top-0 h-full w-1 bg-blue-600"
                  style={{ left: `${getPricePosition()}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                    {product.price.toLocaleString()}원
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-2 text-xs text-gray-600">
                <span>최저가</span>
                <span>평균가</span>
                <span>최고가</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-xs text-green-700 font-semibold mb-1">최저가</p>
                <p className="text-lg font-bold text-green-900">
                  {priceAnalysis.lowest.toLocaleString()}원
                </p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                <p className="text-xs text-yellow-700 font-semibold mb-1">평균가</p>
                <p className="text-lg font-bold text-yellow-900">
                  {priceAnalysis.average.toLocaleString()}원
                </p>
              </div>
              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                <p className="text-xs text-red-700 font-semibold mb-1">최고가</p>
                <p className="text-lg font-bold text-red-900">
                  {priceAnalysis.highest.toLocaleString()}원
                </p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-blue-900 mb-1">
                    {product.price < priceAnalysis.average ? '평균보다 저렴해요!' : product.price === priceAnalysis.average ? '평균 가격이에요' : '평균보다 비싸요'}
                  </p>
                  <p className="text-sm text-blue-700">
                    같은 카테고리 상품 평균가 대비{' '}
                    <strong>
                      {Math.abs(((product.price - priceAnalysis.average) / priceAnalysis.average) * 100).toFixed(1)}%
                      {product.price < priceAnalysis.average ? ' 저렴' : product.price > priceAnalysis.average ? ' 비쌈' : ' 동일'}
                    </strong>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">최근 30일 가격 추이</p>
              <div className="h-32 flex items-end gap-1">
                {[...Array(30)].map((_, i) => {
                  const variance = Math.sin(i / 3) * 0.1 + Math.random() * 0.05
                  const height = 50 + variance * 50
                  return (
                    <div
                      key={i}
                      className="flex-1 bg-blue-200 hover:bg-blue-400 transition-colors rounded-t"
                      style={{ height: `${height}%` }}
                      title={`${i + 1}일 전`}
                    />
                  )
                })}
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                최근 30일간 가격이 안정적으로 유지되고 있어요
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
