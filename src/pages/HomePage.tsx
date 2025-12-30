import { useState } from 'react'

export default function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Tailwind CSS Test
        </h1>
        <p className="text-xl text-gray-600">
          다양한 Tailwind 스타일이 적용되는지 확인하세요
        </p>
      </div>

      {/* Counter Card */}
      <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          카운터 테스트
        </h2>
        <div className="flex items-center justify-center gap-4 mb-4">
          <button
            onClick={() => setCount(count - 1)}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            감소
          </button>
          <span className="text-4xl font-bold text-blue-600 min-w-[100px] text-center">
            {count}
          </span>
          <button
            onClick={() => setCount(count + 1)}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            증가
          </button>
        </div>
        <button
          onClick={() => setCount(0)}
          className="w-full px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition-colors"
        >
          초기화
        </button>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-6 text-white shadow-lg">
          <h3 className="text-xl font-bold mb-2">그라디언트</h3>
          <p>Purple to Pink gradient</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg p-6 text-white shadow-lg">
          <h3 className="text-xl font-bold mb-2">그라디언트</h3>
          <p>Blue to Cyan gradient</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg p-6 text-white shadow-lg">
          <h3 className="text-xl font-bold mb-2">그라디언트</h3>
          <p>Orange to Yellow gradient</p>
        </div>
      </div>

      {/* Buttons Showcase */}
      <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          버튼 스타일
        </h2>
        <div className="flex flex-wrap gap-4">
          <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors">
            Primary
          </button>
          <button className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition-colors">
            Secondary
          </button>
          <button className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md transition-colors">
            Success
          </button>
          <button className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors">
            Danger
          </button>
          <button className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md transition-colors">
            Warning
          </button>
          <button className="px-6 py-2 border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded-md transition-colors">
            Outline
          </button>
        </div>
      </div>

      {/* Responsive Grid */}
      <div className="bg-white rounded-lg shadow-xl p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          반응형 그리드
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
            <div
              key={num}
              className="aspect-square bg-indigo-100 hover:bg-indigo-200 rounded-lg flex items-center justify-center text-indigo-700 font-bold text-xl transition-colors cursor-pointer"
            >
              {num}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
