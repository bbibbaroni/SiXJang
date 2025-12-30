import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import Star from "../assets/mobile/Star.svg";
import Time from "../assets/mobile/Time.svg";
import Locate from "../assets/mobile/Locate.svg";
import Search from "../assets/mobile/Search.svg";
import Notifycations from "../assets/mobile/Notifycat.svg";

interface Product {
  id: number;
  name: string;
  price: string;
  originalPrice?: string;
  image?: string;
  description?: string;
  discount?: number;
  priceNumber?: number;
}

interface Store {
  id: number;
  name: string;
  rating: number;
  reviewCount: number;
  description: string;
  time: string;
  distance: string;
  address: string;
  phone: string;
  openingHours: string;
  closedDays: string;
  products: Product[];
}

// 임시 데이터 (나중에 API나 props로 대체)
const storeData: Record<number, Store> = {
  1: {
    id: 1,
    name: "깡돼후",
    rating: 4.6,
    reviewCount: 342,
    description:
      "24시간 재운 갈비를 바삭하게 튀긴 후라이드와 매콤 달달 튀김과 잘 어우러지는 양념까지",
    time: "30~40분",
    distance: "1.8km",
    address: "부산광역시 중구 부평동 1가 12-3",
    phone: "051-123-4567",
    openingHours: "10:00 - 22:00",
    closedDays: "매주 월요일",
    products: [
      {
        id: 101,
        name: "돼.갈 후라이드",
        price: "12,000",
        priceNumber: 12000,
        description: "24시간 재운 갈비를 바삭하게 튀긴 후라이드",
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
      },
      {
        id: 102,
        name: "돼.갈.후 양념",
        price: "13,000",
        priceNumber: 13000,
        description: "매콤 달달한 양념 소스가 일품",
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
      },
      {
        id: 103,
        name: "돼.갈.후 반반",
        price: "18,000",
        priceNumber: 18000,
        originalPrice: "20,000",
        discount: 10,
        description: "후라이드와 양념을 한번에",
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
      },
      {
        id: 104,
        name: "갈비 강정",
        price: "18,000",
        priceNumber: 18000,
        description: "달콤한 강정 소스에 버무린 갈비",
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
      },
      {
        id: 105,
        name: "돼지갈비 세트",
        price: "25,000",
        priceNumber: 25000,
        description: "2-3인 가족 세트",
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
      },
      {
        id: 106,
        name: "감자튀김",
        price: "5,000",
        priceNumber: 5000,
        description: "바삭한 감자튀김",
        image:
          "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400",
      },
    ],
  },
  2: {
    id: 2,
    name: "싱싱 수산",
    rating: 3.9,
    reviewCount: 156,
    description: "당일 잡은 생선만 취급합니다.",
    time: "16~23분",
    distance: "1.5km",
    address: "부산광역시 중구 부평동 2가 45-6",
    phone: "051-234-5678",
    openingHours: "06:00 - 20:00",
    closedDays: "연중무휴",
    products: [
      {
        id: 201,
        name: "갈치",
        price: "8,000",
        priceNumber: 8000,
        description: "신선한 국내산 갈치",
        image:
          "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400",
      },
      {
        id: 202,
        name: "활 문어",
        price: "22,000",
        priceNumber: 22000,
        description: "살아있는 싱싱한 문어",
        image:
          "https://images.unsplash.com/photo-1608159610312-d8b7cdcc3d1b?w=400",
      },
      {
        id: 203,
        name: "도미",
        price: "26,000",
        priceNumber: 26000,
        description: "자연산 도미",
        image:
          "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400",
      },
      {
        id: 204,
        name: "대하(1KG)",
        price: "20,000",
        priceNumber: 20000,
        description: "큼직한 대하 1kg",
        image:
          "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400",
      },
      {
        id: 205,
        name: "고등어",
        price: "6,000",
        priceNumber: 6000,
        description: "신선한 고등어",
        image:
          "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400",
      },
      {
        id: 206,
        name: "오징어",
        price: "12,000",
        priceNumber: 12000,
        description: "손질된 오징어",
        image:
          "https://images.unsplash.com/photo-1608159610312-d8b7cdcc3d1b?w=400",
      },
    ],
  },
  3: {
    id: 3,
    name: "부평 채소",
    rating: 4.9,
    reviewCount: 523,
    description: "정성을 가득담아 사랑으로 키운 각종 채소",
    time: "5~8분",
    distance: "2.2km",
    address: "부산광역시 중구 부평동 3가 78-9",
    phone: "051-345-6789",
    openingHours: "07:00 - 19:00",
    closedDays: "매주 일요일",
    products: [
      {
        id: 301,
        name: "무",
        price: "4,100",
        priceNumber: 4100,
        description: "국내산 신선한 무",
        image:
          "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400",
      },
      {
        id: 302,
        name: "파",
        price: "3,700",
        priceNumber: 3700,
        description: "향긋한 대파",
        image:
          "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400",
      },
      {
        id: 303,
        name: "배추",
        price: "5,800",
        priceNumber: 5800,
        description: "김장용 배추",
        image:
          "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400",
      },
      {
        id: 304,
        name: "당근",
        price: "2,100",
        priceNumber: 2100,
        description: "유기농 당근",
        image:
          "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400",
      },
      {
        id: 305,
        name: "양파",
        price: "3,500",
        priceNumber: 3500,
        description: "국내산 양파",
        image:
          "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400",
      },
      {
        id: 306,
        name: "감자",
        price: "4,000",
        priceNumber: 4000,
        description: "햇감자",
        image:
          "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400",
      },
    ],
  },
};

const MobileStoreDetailPage = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedTab, setSelectedTab] = useState<"menu" | "info">("menu");
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());

  const store = storeData[Number(storeId) || 1];

  if (!store) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-lg text-[#363F3D]">점포를 찾을 수 없습니다.</p>
      </div>
    );
  }

  const handleAddToCart = (product: Product) => {
    const priceNumber =
      product.priceNumber || parseInt(product.price.replace(/,/g, ""));

    addToCart({
      id: product.id,
      name: product.name,
      price: priceNumber,
      image:
        product.image ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
      vendor: store.name,
      market: "부평깡통시장",
    });

    // 담기 애니메이션 효과
    setAddedItems((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 1000);
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F0FBF8] relative">
      {/* Header */}
      <header className="sticky top-0 left-0 w-full flex justify-between items-center px-4 py-4 bg-[#F0FBF8] z-20 border-b border-[#E5F5F1]">
        <button
          onClick={() => navigate(-1)}
          className="text-[#363F3D] flex items-center justify-center"
        >
          <span className="material-symbols-rounded text-2xl">arrow_back</span>
        </button>
        <h1 className="absolute left-1/2 transform -translate-x-1/2 text-xl font-bold text-[#141414] leading-[1.2em] tracking-[-0.02em]">
          {store.name}
        </h1>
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

      {/* Store Info Section */}
      <div className="flex flex-col gap-3 px-4 py-4 bg-white">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-[#141414] leading-[1.2em] tracking-[-0.02em]">
            {store.name}
          </h2>
          <div className="flex items-center gap-0.5">
            <div className="w-5 h-5 flex items-center justify-center">
              <img src={Star} alt="별점" />
            </div>
            <span className="text-base font-medium text-[#363F3D]">
              {store.rating}
            </span>
            <span className="text-sm text-[rgba(20,20,20,0.4)]">
              ({store.reviewCount})
            </span>
          </div>
        </div>

        <p className="text-sm text-[rgba(20,20,20,0.6)] leading-[1.43em]">
          {store.description}
        </p>

        <div className="flex gap-3">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 flex items-center justify-center">
              <img src={Time} alt="시간" />
            </div>
            <span className="text-xs text-[#515E5B]">{store.time}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 flex items-center justify-center">
              <img src={Locate} alt="위치" />
            </div>
            <span className="text-xs text-[#515E5B]">{store.distance}</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-[#E5F5F1] bg-white sticky top-18 z-10">
        <button
          onClick={() => setSelectedTab("menu")}
          className={`flex-1 py-3 text-base font-bold ${
            selectedTab === "menu"
              ? "text-[#545FFF] border-b-2 border-[#545FFF]"
              : "text-[rgba(54,63,61,0.4)]"
          }`}
        >
          메뉴
        </button>
        <button
          onClick={() => setSelectedTab("info")}
          className={`flex-1 py-3 text-base font-bold ${
            selectedTab === "info"
              ? "text-[#545FFF] border-b-2 border-[#545FFF]"
              : "text-[rgba(54,63,61,0.4)]"
          }`}
        >
          정보
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 pb-6">
        {selectedTab === "menu" ? (
          <div className="flex flex-col gap-3 p-4">
            {store.products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-2 p-4 bg-white rounded-lg shadow-[0px_0px_2px_0px_rgba(20,20,20,0.1)]"
              >
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1 flex-1">
                    <h3 className="text-base font-bold text-[#141414] leading-[1.25em]">
                      {product.name}
                    </h3>
                    {product.description && (
                      <p className="text-xs text-[rgba(20,20,20,0.6)] leading-[1.33em]">
                        {product.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      {product.originalPrice && (
                        <span className="text-xs text-[rgba(20,20,20,0.4)] line-through">
                          {product.originalPrice}원
                        </span>
                      )}
                      <span className="text-base font-bold text-[#141414]">
                        {product.price}원
                      </span>
                      {product.discount && (
                        <span className="text-xs font-bold text-[#FF5757]">
                          {product.discount}%
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg shrink-0 ml-3 transition-colors ${
                      addedItems.has(product.id)
                        ? "bg-[#00C896] text-white"
                        : "bg-[#545FFF] text-white"
                    }`}
                  >
                    {addedItems.has(product.id) ? "담김!" : "담기"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4 p-4">
            <div className="flex flex-col gap-3 p-4 bg-white rounded-lg">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-[#363F3D]">주소</span>
                <span className="text-sm text-[#515E5B]">{store.address}</span>
              </div>
              <div className="w-full h-px bg-[#E5F5F1]" />
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-[#363F3D]">
                  전화번호
                </span>
                <span className="text-sm text-[#515E5B]">{store.phone}</span>
              </div>
              <div className="w-full h-px bg-[#E5F5F1]" />
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-[#363F3D]">
                  영업시간
                </span>
                <span className="text-sm text-[#515E5B]">
                  {store.openingHours}
                </span>
              </div>
              <div className="w-full h-px bg-[#E5F5F1]" />
              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-[#363F3D]">휴무일</span>
                <span className="text-sm text-[#515E5B]">
                  {store.closedDays}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 p-4 bg-white rounded-lg">
              <h3 className="text-base font-bold text-[#141414]">점포 소개</h3>
              <p className="text-sm text-[#515E5B] leading-[1.57em]">
                {store.description}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileStoreDetailPage;
