import { useUser, useClerk } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'

export default function MyPage() {
  const { user, isLoaded } = useUser()
  const { signOut } = useClerk()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">로딩 중...</div>
      </div>
    )
  }

  if (!user) {
    navigate('/sign-in')
    return null
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">마이페이지</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center gap-6 mb-6">
          <img
            src={user.imageUrl}
            alt="프로필 사진"
            className="w-24 h-24 rounded-full border-4 border-blue-100"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {user.fullName || user.username || '사용자'}
            </h2>
            <p className="text-gray-600">{user.primaryEmailAddress?.emailAddress}</p>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">회원 정보</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600 font-medium">이름</span>
              <span className="text-gray-900">
                {user.firstName || user.lastName
                  ? `${user.lastName || ''} ${user.firstName || ''}`.trim()
                  : '미설정'}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600 font-medium">사용자명</span>
              <span className="text-gray-900">{user.username || '미설정'}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600 font-medium">이메일</span>
              <span className="text-gray-900">{user.primaryEmailAddress?.emailAddress}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600 font-medium">이메일 인증</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  user.primaryEmailAddress?.verification?.status === 'verified'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
              >
                {user.primaryEmailAddress?.verification?.status === 'verified'
                  ? '인증 완료'
                  : '미인증'}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600 font-medium">가입일</span>
              <span className="text-gray-900">
                {new Date(user.createdAt || '').toLocaleDateString('ko-KR')}
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600 font-medium">마지막 로그인</span>
              <span className="text-gray-900">
                {user.lastSignInAt
                  ? new Date(user.lastSignInAt).toLocaleDateString('ko-KR')
                  : '정보 없음'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">주문 내역</h3>
        <div className="text-center py-8 text-gray-500">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <p>주문 내역이 없습니다</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">찜한 상품</h3>
        <div className="text-center py-8 text-gray-500">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <p>찜한 상품이 없습니다</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">계정 관리</h3>
        <div className="space-y-3">
          <button
            onClick={() => navigate('/')}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            쇼핑 계속하기
          </button>
          <button
            onClick={handleSignOut}
            className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            로그아웃
          </button>
        </div>
      </div>
    </div>
  )
}
