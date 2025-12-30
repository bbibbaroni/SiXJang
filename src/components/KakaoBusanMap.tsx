import { Map, MapMarker } from 'react-kakao-maps-sdk'
import { useEffect, useState } from 'react'

interface Market {
  id: string
  name: string
  district: string
  x: number
  y: number
  lat: number
  lng: number
}

interface KakaoBusanMapProps {
  markets: Market[]
  selectedMarket: string
  hoveredMarket: string | null
  onMarketClick: (marketName: string) => void
}

const BUSAN_CENTER = { lat: 35.1796, lng: 129.0756 }

export default function KakaoBusanMap({ markets, selectedMarket, hoveredMarket, onMarketClick }: KakaoBusanMapProps) {
  const [mapCenter, setMapCenter] = useState(BUSAN_CENTER)
  const [mapLevel, setMapLevel] = useState(8)

  useEffect(() => {
    if (hoveredMarket && hoveredMarket !== 'all') {
      const market = markets.find(m => m.name === hoveredMarket)
      if (market) {
        setMapCenter({ lat: market.lat, lng: market.lng })
        setMapLevel(4)
      }
    } else if (selectedMarket && selectedMarket !== 'all') {
      const market = markets.find(m => m.name === selectedMarket)
      if (market) {
        setMapCenter({ lat: market.lat, lng: market.lng })
        setMapLevel(5)
      }
    } else {
      setMapCenter(BUSAN_CENTER)
      setMapLevel(8)
    }
  }, [hoveredMarket, selectedMarket, markets])

  const apiKey = import.meta.env.VITE_KAKAO_MAP_API_KEY

  if (!apiKey) {
    return (
      <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center border-2 border-blue-200">
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🗺️</div>
          <p className="text-blue-900 font-bold mb-2">카카오맵 API 키가 필요합니다</p>
          <p className="text-blue-700 text-sm">
            .env.local 파일에 VITE_KAKAO_MAP_API_KEY를 추가해주세요
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden border-2 border-blue-200 shadow-lg relative">
      <Map
        center={mapCenter}
        level={mapLevel}
        style={{ width: '100%', height: '100%' }}
      >
        {markets.map((market) => {
          const isSelected = selectedMarket === market.name || selectedMarket === 'all'
          const isHovered = hoveredMarket === market.name

          return (
            <MapMarker
              key={market.id}
              position={{ lat: market.lat, lng: market.lng }}
              onClick={() => onMarketClick(market.name)}
              image={{
                src: isHovered || (isSelected && selectedMarket !== 'all')
                  ? 'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_red.png'
                  : 'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_blue.png',
                size: {
                  width: isHovered ? 48 : isSelected ? 40 : 32,
                  height: isHovered ? 56 : isSelected ? 46 : 37
                }
              }}
              title={market.name}
            />
          )
        })}
      </Map>

      {/* 범례 */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-xl border border-blue-200 z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-md"></div>
            <span className="text-xs font-bold text-gray-700">선택/호버</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-md"></div>
          <span className="text-xs font-bold text-gray-700">전체 시장</span>
        </div>
      </div>
    </div>
  )
}
