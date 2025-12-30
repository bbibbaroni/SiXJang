import { useNavigate } from "react-router-dom";
import Menu from "../assets/mobile/Menu.svg";
import Notifycations from "../assets/mobile/Notifycat.svg";

const MerchantHomePage = () => {
  const navigate = useNavigate();

  const stats = {
    todayOrders: 12,
    todayRevenue: 245000,
    totalProducts: 24,
  };

  return (
    <div className="w-full min-h-screen flex flex-col pt-[62px] bg-[#F0FBF8] relative pb-24">
      {/* Header */}
      <header className="absolute top-0 left-0 w-full flex justify-between items-center px-4 py-4 z-20 bg-[#F0FBF8]">
        <h1 className="text-2xl font-bold text-[#141414] leading-[1.25em] tracking-[-0.01em]">
          점포 관리
        </h1>
        <div className="flex items-center gap-4">
          <button className="text-[#363F3D]">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={Notifycations} alt="알림" />
            </div>
          </button>
          <button className="text-[#363F3D]">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={Menu} alt="메뉴" />
            </div>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col gap-4 px-4 py-4">
        {/* Stats Cards */}
        <div className="flex flex-col gap-3">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-base text-[#515E5B]">오늘 주문</span>
              <span className="text-3xl font-bold text-[#545FFF]">
                {stats.todayOrders}건
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-base text-[#515E5B]">오늘 매출</span>
              <span className="text-3xl font-bold text-[#363F3D]">
                {stats.todayRevenue.toLocaleString()}원
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 mt-4">
          <button
            onClick={() => navigate("/merchant/store-register")}
            className="w-full bg-[#545FFF] text-white rounded-2xl p-6 shadow-sm active:bg-[#4349CC] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold">점포 등록/수정</span>
              <span className="material-symbols-rounded text-3xl">store</span>
            </div>
          </button>

          <button
            onClick={() => navigate("/merchant/products")}
            className="w-full bg-white text-[#363F3D] rounded-2xl p-6 shadow-sm active:bg-[#E5F5F1] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold">상품 관리</span>
              <span className="material-symbols-rounded text-3xl">
                inventory_2
              </span>
            </div>
          </button>

          <button
            onClick={() => navigate("/merchant/orders")}
            className="w-full bg-white text-[#363F3D] rounded-2xl p-6 shadow-sm active:bg-[#E5F5F1] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold">주문 관리</span>
              <span className="material-symbols-rounded text-3xl">
                receipt_long
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MerchantHomePage;
