import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Search from "../assets/mobile/Search.svg";
import Notifycations from "../assets/mobile/Notifycat.svg";
import Time from "../assets/mobile/Time.svg";

interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: "배달완료" | "배달중" | "준비중" | "취소됨";
  storeName: string;
  items: OrderItem[];
  totalPrice: number;
  deliveryTime: string;
}

const MobileOrderHistoryPage = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<"전체" | "배달중" | "완료">(
    "전체"
  );

  // 샘플 주문 데이터
  const orders: Order[] = [
    {
      id: "1",
      orderNumber: "A7B3C9D2",
      date: "2024-12-31 14:30",
      status: "배달중",
      storeName: "깡돼후",
      items: [
        { id: 1, name: "돼.갈 후라이드", quantity: 2, price: 12000 },
        { id: 2, name: "갈비 강정", quantity: 1, price: 18000 },
      ],
      totalPrice: 42000,
      deliveryTime: "30~40분",
    },
    {
      id: "2",
      orderNumber: "F2E8K1M5",
      date: "2024-12-30 18:20",
      status: "배달완료",
      storeName: "싱싱 수산",
      items: [
        { id: 3, name: "활 문어", quantity: 1, price: 22000 },
        { id: 4, name: "대하(1KG)", quantity: 1, price: 20000 },
      ],
      totalPrice: 42000,
      deliveryTime: "16~23분",
    },
    {
      id: "3",
      orderNumber: "P9Q4R7S1",
      date: "2024-12-29 12:15",
      status: "배달완료",
      storeName: "부평 채소",
      items: [
        { id: 5, name: "무", quantity: 2, price: 4100 },
        { id: 6, name: "배추", quantity: 1, price: 5800 },
        { id: 7, name: "당근", quantity: 3, price: 2100 },
      ],
      totalPrice: 16300,
      deliveryTime: "5~8분",
    },
  ];

  const formatPrice = (price: number) => {
    return price.toLocaleString("ko-KR");
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "배달중":
        return "text-[#545FFF]";
      case "준비중":
        return "text-[#FFA500]";
      case "배달완료":
        return "text-[#515E5B]";
      case "취소됨":
        return "text-[rgba(20,20,20,0.4)]";
      default:
        return "text-[#515E5B]";
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (selectedTab === "전체") return true;
    if (selectedTab === "배달중")
      return order.status === "배달중" || order.status === "준비중";
    if (selectedTab === "완료") return order.status === "배달완료";
    return true;
  });

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F0FBF8]">
      {/* Header */}
      <header className="sticky top-0 left-0 w-full flex justify-between items-center px-4 py-4 bg-[#F0FBF8] z-20 border-b border-[#E5F5F1]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-[#363F3D]">
            <span className="material-symbols-rounded text-2xl">
              arrow_back
            </span>
          </button>
          <h1 className="text-2xl font-bold text-[#141414] leading-[1.2em] tracking-[-0.02em]">
            주문 내역
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-[#363F3D]">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={Search} alt="검색" />
            </div>
          </button>
          <button className="text-[#363F3D]">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={Notifycations} alt="알림" />
            </div>
          </button>
        </div>
      </header>

      {/* Tab Section */}
      <div className="flex justify-center items-center gap-6 py-3 bg-[#F0FBF8] border-b border-[#E5F5F1]">
        {(["전체", "배달중", "완료"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`text-lg font-bold leading-[1.2em] tracking-[-0.02em] transition-all ${
              selectedTab === tab
                ? "text-[#363F3D] scale-110 underline"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="flex flex-col gap-3 p-4">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <span className="material-symbols-rounded text-6xl text-[rgba(54,63,61,0.3)]">
              receipt_long
            </span>
            <p className="text-lg text-[rgba(54,63,61,0.6)] text-center">
              주문 내역이 없습니다
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-[#545FFF] text-white text-base font-medium rounded-lg"
            >
              쇼핑 시작하기
            </button>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col gap-4 p-4 bg-white rounded-lg shadow-[0px_0px_2px_0px_rgba(20,20,20,0.1)]"
            >
              {/* Order Header */}
              <div className="flex justify-between items-start pb-3 border-b border-[#E5F5F1]">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[rgba(20,20,20,0.6)]">
                      {order.date}
                    </span>
                    <span className="text-xs text-[rgba(20,20,20,0.4)]">|</span>
                    <span className="text-xs text-[rgba(20,20,20,0.6)]">
                      주문번호: {order.orderNumber}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#141414]">
                    {order.storeName}
                  </h3>
                </div>
                <span
                  className={`text-sm font-bold ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>

              {/* Order Items */}
              <div className="flex flex-col gap-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center"
                  >
                    <span className="text-sm text-[#363F3D]">
                      {item.name} x {item.quantity}
                    </span>
                    <span className="text-sm text-[#515E5B]">
                      {formatPrice(item.price * item.quantity)}원
                    </span>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="flex justify-between items-center pt-3 border-t border-[#E5F5F1]">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <img src={Time} alt="시간" />
                  </div>
                  <span className="text-xs text-[#515E5B]">
                    {order.deliveryTime}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#515E5B]">총 결제금액</span>
                  <span className="text-lg font-bold text-[#141414]">
                    {formatPrice(order.totalPrice)}원
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                {order.status === "배달중" && (
                  <button className="flex-1 py-2.5 bg-[#545FFF] text-white text-sm font-bold rounded-lg">
                    배달 현황 보기
                  </button>
                )}
                {order.status === "배달완료" && (
                  <>
                    <button
                      onClick={() => navigate(`/store/${order.id}`)}
                      className="flex-1 py-2.5 bg-[#E5F5F1] text-[#363F3D] text-sm font-bold rounded-lg"
                    >
                      재주문하기
                    </button>
                    <button className="flex-1 py-2.5 bg-[#545FFF] text-white text-sm font-bold rounded-lg">
                      리뷰 작성
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MobileOrderHistoryPage;
