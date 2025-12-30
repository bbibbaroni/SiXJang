export default function Banner() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 mb-8 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">🌊 부산 전통시장 특산물</h2>
          <p className="text-blue-100 text-lg">바다의 신선함을 부산에서 직배송합니다</p>
        </div>
        <div className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold text-xl">
          오늘만 최대 30% 할인
        </div>
      </div>
    </div>
  )
}
