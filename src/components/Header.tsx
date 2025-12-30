import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useUser, useClerk } from '@clerk/clerk-react'
import { useCart } from '../contexts/CartContext'
import Logo from '../assets/LOGO.svg'

const navItems = [
  { to: '/', label: '전체상품' },
  { to: '/categories/vegetables', label: '채소/과일' },
  { to: '/categories/meat', label: '정육/수산' },
  { to: '/categories/side-dish', label: '반찬/김치' },
  { to: '/categories/snacks', label: '간식/음료' },
  { to: '/vendors', label: '상인찾기' },
]

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const { isSignedIn } = useUser()
  const { signOut } = useClerk()
  const { getTotalItems } = useCart()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={Logo} alt="부산 시장장 로고" className="h-12 w-auto" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">부산 시장장</h1>
              <p className="text-xs text-gray-500">부산 전통시장 직거래</p>
            </div>
          </Link>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="부산 시장에서 어떤 상품을 찾으시나요?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-gray-900"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                검색
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isSignedIn ? (
              <>
                <button
                  onClick={() => navigate('/mypage')}
                  className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-xs">마이페이지</span>
                </button>
                <button
                  onClick={() => navigate('/cart')}
                  className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors relative"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-xs">장바구니</span>
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
                      {getTotalItems()}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => signOut()}
                  className="px-6 py-2 text-gray-700 hover:text-red-600 font-medium transition-colors"
                >
                  로그아웃
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/sign-in')}
                  className="px-6 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  로그인
                </button>
                <button
                  onClick={() => navigate('/sign-up')}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  회원가입
                </button>
              </>
            )}
          </div>
        </div>

        <nav className="border-t border-gray-100">
          <ul className="flex items-center gap-8 py-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
