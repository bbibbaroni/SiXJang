import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const MobileOrderCompletePage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 페이지 진입 시 스크롤을 최상단으로
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-[#F0FBF8] px-6 py-8">
      {/* Success Icon */}
      <div className="flex items-center justify-center w-24 h-24 bg-[#545FFF] rounded-full mb-6">
        <span className="material-symbols-rounded text-5xl text-white font-light">
          check
        </span>
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-[#141414] text-center mb-3 leading-[1.2em] tracking-[-0.02em]">
        주문이 완료되었습니다
      </h1>

      {/* Description */}
      <p className="text-base text-[#515E5B] text-center mb-8 leading-[1.5em]">
        주문하신 상품이 곧 배달될 예정입니다.
        <br />
        주문 내역은 마이페이지에서 확인하실 수 있습니다.
      </p>

      {/* Order Info Card */}
      <div className="w-full max-w-md bg-white rounded-lg shadow-[0px_0px_4px_0px_rgba(20,20,20,0.1)] p-6 mb-6">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center pb-4 border-b border-[#E5F5F1]">
            <span className="text-sm text-[#515E5B]">주문번호</span>
            <span className="text-base font-medium text-[#141414]">
              {Math.random().toString(36).substring(2, 10).toUpperCase()}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-[#515E5B]">예상 배달 시간</span>
            <span className="text-base font-bold text-[#545FFF]">30~40분</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="w-full max-w-md flex flex-col gap-3">
        <button
          onClick={() => navigate("/")}
          className="w-full py-4 bg-[#545FFF] text-white text-lg font-bold rounded-lg"
        >
          홈으로 가기
        </button>
        <button
          onClick={() => navigate("/orders")}
          className="w-full py-4 bg-white text-[#545FFF] text-lg font-bold rounded-lg border-2 border-[#545FFF]"
        >
          주문 내역 보기
        </button>
      </div>
    </div>
  );
};

export default MobileOrderCompletePage;
