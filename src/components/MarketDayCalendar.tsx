import { useState } from 'react'

interface MarketDay {
  market: string
  days: number[] // 0: 일요일, 1: 월요일, ..., 6: 토요일
  dates: number[] // 매달 특정 날짜 (예: 3일, 8일)
}

const marketDays: MarketDay[] = [
  { market: '자갈치시장', days: [], dates: [] }, // 매일
  { market: '국제시장', days: [], dates: [] }, // 매일
  { market: '부평깡통시장', days: [], dates: [] }, // 매일
  { market: '서면시장', days: [2, 7], dates: [] }, // 화요일, 일요일
  { market: '해운대전통시장', days: [3, 6], dates: [] }, // 수요일, 토요일
  { market: '광복동먹자골목', days: [], dates: [3, 8, 13, 18, 23, 28] }, // 매달 3, 8, 13, 18, 23, 28일
]

export default function MarketDayCalendar() {
  const [currentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const today = currentDate.getDate()
  const todayDayOfWeek = currentDate.getDay()

  // 이번 달의 첫날과 마지막 날
  const firstDay = new Date(year, month, 1).getDay()
  const lastDate = new Date(year, month + 1, 0).getDate()

  // 날짜 배열 생성
  const days = []

  // 빈 칸 추가 (이전 달)
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  // 현재 달의 날짜 추가
  for (let i = 1; i <= lastDate; i++) {
    days.push(i)
  }

  // 특정 날짜에 장이 서는 시장 찾기
  const getMarketsForDate = (date: number | null) => {
    if (!date) return []

    const dayOfWeek = new Date(year, month, date).getDay()
    const markets: string[] = []

    marketDays.forEach((marketDay) => {
      // 매일 여는 시장
      if (marketDay.days.length === 0 && marketDay.dates.length === 0) {
        markets.push(marketDay.market)
      }
      // 요일별 장날
      else if (marketDay.days.includes(dayOfWeek)) {
        markets.push(marketDay.market)
      }
      // 날짜별 장날
      else if (marketDay.dates.includes(date)) {
        markets.push(marketDay.market)
      }
    })

    return markets
  }

  const weekDays = ['일', '월', '화', '수', '목', '금', '토']

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 border border-gray-100">
      <h3 className="font-bold text-lg mb-3 text-gray-900 flex items-center gap-2">
        <span className="text-xl">📅</span>
        {month + 1}월 장날 캘린더
      </h3>

      {/* 요일 헤더 */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`text-center text-xs font-bold py-1 ${
              index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : 'text-gray-600'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((date, index) => {
          const markets = getMarketsForDate(date)
          const isToday = date === today
          const dayOfWeek = date ? new Date(year, month, date).getDay() : null

          return (
            <div
              key={index}
              className={`relative aspect-square flex flex-col items-center justify-center text-sm rounded-lg transition-all ${
                !date
                  ? 'bg-transparent'
                  : isToday
                  ? 'bg-blue-600 text-white font-bold ring-2 ring-blue-400'
                  : markets.length > 0
                  ? 'bg-blue-50 hover:bg-blue-100 cursor-pointer'
                  : 'bg-gray-50 hover:bg-gray-100'
              } ${
                dayOfWeek === 0 && date ? 'text-red-500' : dayOfWeek === 6 && date ? 'text-blue-500' : ''
              }`}
            >
              {date && (
                <>
                  <span className={isToday ? 'text-white' : ''}>{date}</span>
                  {markets.length > 0 && (
                    <div className="absolute bottom-0.5 flex gap-0.5">
                      {markets.slice(0, 3).map((_, i) => (
                        <div
                          key={i}
                          className={`w-1 h-1 rounded-full ${
                            isToday ? 'bg-white' : 'bg-blue-600'
                          }`}
                        ></div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>

      {/* 오늘의 장날 */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-sm font-bold text-gray-700 mb-2">오늘의 장날</div>
        {getMarketsForDate(today).length > 0 ? (
          <div className="space-y-1">
            {getMarketsForDate(today).map((market) => (
              <div
                key={market}
                className="text-xs px-3 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium"
              >
                {market}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500">오늘은 정기 장날이 아닙니다.</p>
        )}
      </div>

      {/* 범례 */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            <span>장날</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-600 rounded-sm ring-2 ring-blue-400"></div>
            <span>오늘</span>
          </div>
        </div>
      </div>
    </div>
  )
}
