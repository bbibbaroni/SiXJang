import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Order {
  id: number;
  customerName: string;
  items: string[];
  totalAmount: number;
  status: "대기" | "준비중" | "완료" | "취소";
  orderTime: string;
  deliveryType: "배달" | "찾아가기";
}

const MerchantOrdersPage = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<"대기" | "완료">("대기");
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 1,
      customerName: "김철수",
      items: ["갈치 2개", "활 문어 1개"],
      totalAmount: 38000,
      status: "대기",
      orderTime: "10:30",
      deliveryType: "배달",
    },
    {
      id: 2,
      customerName: "이영희",
      items: ["도미 1개"],
      totalAmount: 26000,
      status: "준비중",
      orderTime: "11:15",
      deliveryType: "찾아가기",
    },
    {
      id: 3,
      customerName: "박민수",
      items: ["대하 1kg", "갈치 1개"],
      totalAmount: 28000,
      status: "완료",
      orderTime: "09:45",
      deliveryType: "배달",
    },
  ]);

  const updateOrderStatus = (
    id: number,
    status: "대기" | "준비중" | "완료" | "취소"
  ) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const pendingOrders = orders.filter(
    (o) => o.status === "대기" || o.status === "준비중"
  );
  const completedOrders = orders.filter(
    (o) => o.status === "완료" || o.status === "취소"
  );

  const displayOrders =
    selectedTab === "대기" ? pendingOrders : completedOrders;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "대기":
        return "bg-[#FFE5E5] text-[#FF5757]";
      case "준비중":
        return "bg-[#FFF4E5] text-[#FF9800]";
      case "완료":
        return "bg-[#E5F5F1] text-[#545FFF]";
      case "취소":
        return "bg-[#F5F5F5] text-[#515E5B]";
      default:
        return "bg-[#E5F5F1] text-[#515E5B]";
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col pt-[62px] bg-[#F0FBF8] relative pb-24">
      {/* Header */}
      <header className="absolute top-0 left-0 w-full flex items-center px-4 py-4 z-20 bg-[#F0FBF8]">
        <button
          onClick={() => navigate("/merchant")}
          className="text-[#363F3D] mr-3"
        >
          <span className="material-symbols-rounded text-3xl">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold text-[#141414] leading-[1.25em] tracking-[-0.01em]">
          주문 관리
        </h1>
      </header>

      {/* Tabs */}
      <div className="flex justify-center items-end gap-6 py-3 px-4">
        <button
          onClick={() => setSelectedTab("대기")}
          className={`text-xl font-bold leading-[1.2em] tracking-[-0.02em] transition-all pb-2 ${
            selectedTab === "대기"
              ? "text-[#363F3D] scale-[1.1] border-b-4 border-[#545FFF]"
              : "text-[rgba(54,63,61,0.4)]"
          }`}
        >
          대기중 ({pendingOrders.length})
        </button>
        <button
          onClick={() => setSelectedTab("완료")}
          className={`text-xl font-bold leading-[1.2em] tracking-[-0.02em] transition-all pb-2 ${
            selectedTab === "완료"
              ? "text-[#363F3D] scale-[1.1] border-b-4 border-[#545FFF]"
              : "text-[rgba(54,63,61,0.4)]"
          }`}
        >
          완료 ({completedOrders.length})
        </button>
      </div>

      {/* Orders List */}
      <div className="flex flex-col gap-3 px-4 py-4">
        {displayOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <span className="material-symbols-rounded text-6xl text-[rgba(54,63,61,0.4)] mb-3">
              receipt_long
            </span>
            <p className="text-lg text-[rgba(54,63,61,0.4)]">
              {selectedTab === "대기"
                ? "대기중인 주문이 없습니다"
                : "완료된 주문이 없습니다"}
            </p>
          </div>
        ) : (
          displayOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-[#141414]">
                      {order.customerName}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-base text-[#515E5B]">{order.orderTime}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-lg text-sm font-medium ${
                    order.deliveryType === "배달"
                      ? "bg-[#E5F5F1] text-[#545FFF]"
                      : "bg-[#FFF4E5] text-[#FF9800]"
                  }`}
                >
                  {order.deliveryType}
                </span>
              </div>

              <div className="bg-[#F0FBF8] rounded-xl p-3 mb-3">
                {order.items.map((item, idx) => (
                  <p key={idx} className="text-base text-[#363F3D]">
                    • {item}
                  </p>
                ))}
              </div>

              <div className="flex justify-between items-center mb-3">
                <span className="text-base text-[#515E5B]">총 금액</span>
                <span className="text-xl font-bold text-[#363F3D]">
                  {order.totalAmount.toLocaleString()}원
                </span>
              </div>

              {(order.status === "대기" || order.status === "준비중") && (
                <div className="flex gap-2">
                  {order.status === "대기" && (
                    <>
                      <button
                        onClick={() => updateOrderStatus(order.id, "준비중")}
                        className="flex-1 bg-[#545FFF] text-white text-base font-bold rounded-xl p-3 active:bg-[#4349CC] transition-colors"
                      >
                        접수
                      </button>
                      <button
                        onClick={() => {
                          if (confirm("주문을 취소하시겠습니까?")) {
                            updateOrderStatus(order.id, "취소");
                          }
                        }}
                        className="flex-1 bg-[#FFE5E5] text-[#FF5757] text-base font-bold rounded-xl p-3 active:bg-[#FFCCCC] transition-colors"
                      >
                        취소
                      </button>
                    </>
                  )}
                  {order.status === "준비중" && (
                    <button
                      onClick={() => updateOrderStatus(order.id, "완료")}
                      className="w-full bg-[#545FFF] text-white text-base font-bold rounded-xl p-3 active:bg-[#4349CC] transition-colors"
                    >
                      완료 처리
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MerchantOrdersPage;
