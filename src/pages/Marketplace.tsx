import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Map, MapMarker } from 'react-kakao-maps-sdk'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'
import { busanMarkets, sampleProducts } from '../data'

export default function Marketplace() {
  const [hoveredMarket, setHoveredMarket] = useState<string | null>(null)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  const featuredProducts = sampleProducts.slice(0, 4)
  const newProducts = sampleProducts.filter(p => p.isNew).slice(0, 4)
  const saleProducts = sampleProducts.filter(p => p.discount).slice(0, 4)

  const apiKey = import.meta.env.VITE_KAKAO_MAP_API_KEY

  return (
    <div className="w-full">
      <div className="px-4 py-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 mb-12 text-white shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">부산 시장의 모든 것, 식스장</h1>
              <p className="text-blue-100 text-lg md:text-xl mb-8">
                자갈치, 국제시장 등 부산의 활기 넘치는 시장 상품을 집에서 편하게 만나보세요.
              </p>
              <div className="flex gap-4 justify-center md:justify-start">
                <Link
                  to="/products"
                  className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-lg"
                >
                  전체 상품 보기
                </Link>
                <Link
                  to="#markets"
                  className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-400 transition-all shadow-lg"
                >
                  시장별로 보기
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1590424949871-337a67f1a0a5?w=500"
                alt="Busan Market"
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Featured Products Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">추천 상품</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:-translate-y-2">
                <Link to={`/products/${product.id}`}>
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                </Link>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.market}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xl">{product.price.toLocaleString()}원</span>
                    <button onClick={() => addToCart(product)} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">
                      담기
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shop by Market Section */}
        <div id="markets" className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">시장별로 보기</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="h-96 rounded-2xl overflow-hidden shadow-lg border-4 border-blue-200">
              {apiKey ? (
                <Map center={{ lat: 35.15, lng: 129.07 }} level={8} style={{ width: '100%', height: '100%' }}>
                  {busanMarkets.map(market => (
                    <MapMarker
                      key={market.id}
                      position={{ lat: market.lat, lng: market.lng }}
                      title={market.name}
                      onMouseOver={() => setHoveredMarket(market.name)}
                      onMouseOut={() => setHoveredMarket(null)}
                    />
                  ))}
                </Map>
              ) : (
                <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                  <p className="text-blue-800 font-semibold">카카오맵 API 키를 설정해주세요.</p>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {busanMarkets.map(market => (
                <Link
                  key={market.id}
                  to={`/market/${market.id}`}
                  onMouseEnter={() => setHoveredMarket(market.name)}
                  onMouseLeave={() => setHoveredMarket(null)}
                  className={`block p-4 rounded-2xl text-center transition-all shadow-md ${
                    hoveredMarket === market.name ? 'bg-blue-600 text-white scale-105' : 'bg-white hover:bg-blue-50'
                  }`}
                >
                  <h3 className="font-bold text-lg">{market.name}</h3>
                  <p className={`${hoveredMarket === market.name ? 'text-blue-200' : 'text-gray-500'}`}>{market.district}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Shop by Category Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">카테고리별로 보기</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: '채소/과일', icon: '🥬', link: '/category/vegetables' },
              { name: '정육/수산', icon: '🐟', link: '/category/meat' },
              { name: '반찬/김치', icon: '🥘', link: '/category/side-dish' },
              { name: '간식/음료', icon: '🍱', link: '/category/snacks' },
            ].map(category => (
              <Link key={category.name} to={category.link} className="bg-white p-6 rounded-2xl shadow-lg text-center transition-transform hover:-translate-y-2">
                <span className="text-4xl">{category.icon}</span>
                <h3 className="font-bold text-xl mt-4">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Today's Deals Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">오늘의 할인 상품</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {saleProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:-translate-y-2">
                <Link to={`/products/${product.id}`}>
                  <div className="relative">
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                    <span className="absolute top-2 right-2 bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                      {product.discount}%
                    </span>
                  </div>
                </Link>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-gray-500 line-through">
                      {product.originalPrice?.toLocaleString()}원
                    </span>
                    <span className="font-bold text-xl text-red-600">{product.price.toLocaleString()}원</span>
                  </div>
                  <button onClick={() => addToCart(product)} className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">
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
