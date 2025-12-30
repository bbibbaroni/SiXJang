export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">🌊 부산 시장장</h3>
            <p className="text-sm text-gray-400">
              부산 전통시장의<br />
              신선한 특산물을 온라인으로
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">고객센터</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">공지사항</a></li>
              <li><a href="#" className="hover:text-white transition-colors">자주 묻는 질문</a></li>
              <li><a href="#" className="hover:text-white transition-colors">1:1 문의</a></li>
              <li className="text-white font-medium pt-2">1588-1234</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">이용안내</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">이용약관</a></li>
              <li><a href="#" className="hover:text-white transition-colors">개인정보처리방침</a></li>
              <li><a href="#" className="hover:text-white transition-colors">배송/반품 안내</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">상인 입점 문의</h4>
            <p className="text-sm text-gray-400 mb-3">
              부산 전통시장 상인분들의<br />
              온라인 판로를 지원합니다
            </p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              입점 문의하기
            </button>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2025 부산 시장장(Busan SiXJang). All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
