import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerLogo from "../assets/mobile/BannerLogo.svg";
import BottomArrow from "../assets/mobile/BottomArrow.svg";
import Locate from "../assets/mobile/Locate.svg";
import Menu from "../assets/mobile/Menu.svg";
import Notifycations from "../assets/mobile/Notifycat.svg";
import Search from "../assets/mobile/Search.svg";
import Star from "../assets/mobile/Star.svg";
import Time from "../assets/mobile/Time.svg";
import ArrowForward from "../assets/mobile/ArrowForward.svg";

const MobileHomePage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("모두보기");
  const [deliveryType, setDeliveryType] = useState<"배달" | "찾아가기">("배달");

  const categories = [
    "모두보기",
    "밥",
    "분식",
    "간식",
    "안주",
    "해산물",
    "채소",
    "과일",
    "정육",
  ];

  const stores = [
    {
      id: 1,
      name: "깡돼후",
      rating: 4.6,
      description:
        "24시간 재운 갈비를 바삭하게 튀긴 후라이드와 매콤 달달 튀김과 잘 어우러지는 양념까지",
      time: "30~40분",
      distance: "1.8km",
      products: [
        { name: "돼.갈 후라이드", price: "12,000 ~" },
        { name: "돼.갈.후 양념", price: "13,000 ~" },
        { name: "돼.갈.후 반반", price: "18,000 ~" },
        { name: "갈비 강정", price: "18,000 ~" },
      ],
    },
    {
      id: 2,
      name: "싱싱 수산",
      rating: 3.9,
      description: "당일 잡은 생선만 취급합니다.",
      time: "16~23분",
      distance: "1.5km",
      products: [
        { name: "갈치", price: "8,000 ~" },
        { name: "활 문어", price: "22,000 ~" },
        { name: "도미", price: "26,000 ~" },
        { name: "대하(1KG)", price: "20,000 ~" },
      ],
      hasMore: true,
    },
    {
      id: 3,
      name: "부평 채소",
      rating: 4.9,
      description: "정성을 가득담아 사랑으로 키운 각종 채소",
      time: "5~8분",
      distance: "2.2km",
      products: [
        { name: "무", price: "4,100 ~" },
        { name: "파", price: "3,700" },
        { name: "배추", price: "5,800" },
        { name: "당근", price: "2,100" },
      ],
    },
  ];

  return (
    <div className="width-[100%] height-[100%] flex flex-col gap-3 pt-[62px] bg-[#F0FBF8] relative">
      {/* Header */}
      <header className="absolute top-0 left-0 w-[100%] flex justify-between items-center px-4 py-4 z-20">
        <div className="flex items-center justify-center align-middle gap-1.5">
          <h1 className="text-2xl font-bold text-[#141414] leading-[1.25em] tracking-[-0.01em]">
            부평깡통시장
          </h1>
          <button className="text-[#363F3D] flex items-center justify-center">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={BottomArrow} />
            </div>
          </button>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[#363F3D]">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={Search} />
            </div>
          </button>
          <button className="text-[#363F3D]">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={Notifycations} />
            </div>
          </button>
          <button className="text-[#363F3D]">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={Menu} />
            </div>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col gap-2">
        {/* Tab Section */}
        <div className="flex justify-center items-end gap-6 py-1.5 content-end">
          <button
            onClick={() => setDeliveryType("배달")}
            className={`text-xl font-bold leading-[1.2em] tracking-[-0.02em] transition-all ${
              deliveryType === "배달"
                ? "text-[#363F3D] scale-[1.2] underline"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            배달
          </button>
          <button
            onClick={() => setDeliveryType("찾아가기")}
            className={`text-xl font-bold leading-[1.2em] tracking-[-0.02em] transition-all ${
              deliveryType === "찾아가기"
                ? "text-[#363F3D] scale-[1.2] underline"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            찾아가기
          </button>
        </div>

        {/* Category & Banner Section */}
        <div className="flex flex-col">
          {/* Category Pills */}
          <div className="flex gap-2 px-1.5 py-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex justify-center items-center px-3 py-1.5 rounded-full whitespace-nowrap ${
                  selectedCategory === category
                    ? "bg-[#545FFF] text-[#E7EEED]"
                    : "bg-[#E5F5F1] text-[#515E5B]"
                }`}
              >
                <span className="text-sm leading-[1.29em]"># {category}</span>
              </button>
            ))}
          </div>

          {/* Banner */}
          <div className="flex justify-center items-center gap-4 px-6 py-6 bg-[#545FFF] relative">
            <img src={BannerLogo} />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white leading-[1.2em] tracking-[-0.02em]">
                시장을 이제부터
              </span>
              <span className="text-xl font-bold text-white leading-[1.2em] tracking-[-0.02em]">
                편리하고, 쉽게!
              </span>
            </div>
            <div className="absolute bottom-[6px] flex items-center gap-0.5">
              <div className="w-1 h-1 bg-[#BDDAD3] rounded-sm" />
              <div className="w-1 h-1 bg-[#BDDAD3] rounded-sm" />
              <div className="w-3 h-1 bg-[#F0FBF8] rounded-sm" />
            </div>
          </div>
        </div>

        {/* Stores List */}
        <div className="flex flex-col gap-2">
          {stores.map((store, storeIndex) => (
            <React.Fragment key={store.id}>
              <div
                className="flex flex-col gap-4 px-3 py-2 w-[100%] cursor-pointer"
                onClick={() => navigate(`/store/${store.id}`)}
              >
                {/* Products Grid */}
                <div className="flex gap-3 overflow-x-auto">
                  {store.products.map((product, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col p-1.5 w-[112px] h-[112px] bg-[#E5F5F1] rounded-lg shadow-[0px_0px_1px_0px_rgba(20,20,20,0.4)] flex-shrink-0"
                    >
                      <span className="text-[11px] text-[#E7EEED] leading-[1.27em]">
                        {product.name}
                      </span>
                      <span className="text-[11px] font-medium text-[#E7EEED] leading-[1.27em]">
                        {product.price}
                      </span>
                    </div>
                  ))}
                  <div className="flex flex-col justify-center items-center gap-1 p-1.5 w-28 h-28 bg-[#E5F5F1] rounded-lg shadow-[0px_0px_1px_0px_rgba(20,20,20,0.4)] flex-shrink-0">
                    <div className="flex justify-center items-center p-1.5 bg-[#F0FBF8] rounded-full">
                      <span className="material-symbols-rounded text-xl font-light text-[#515E5B]">
                        <div className="w-5 h-5 flex items-center justify-center">
                          <img src={ArrowForward} />
                        </div>
                      </span>
                    </div>
                    <span className="text-[9px] text-[#515E5B] text-center leading-[1.33em]">
                      더보기
                    </span>
                  </div>
                </div>

                {/* Store Info */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xl font-bold text-[#141414] leading-[1.2em] tracking-[-0.02em]">
                      {store.name}
                    </h3>
                    <div className="flex items-center">
                      <span className="material-symbols-rounded text-base font-light text-[#FFC233]">
                        <div className="w-4 h-4 flex items-center justify-center">
                          <img src={Star} />
                        </div>
                      </span>
                      <span className="text-[15px] text-[#363F3D] leading-[1.47em]">
                        {store.rating}
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-[rgba(20,20,20,0.4)] leading-[1.27em] width-[168px]">
                    {store.description}
                  </p>
                  <div className="flex gap-2">
                    <div className="flex items-center">
                      <span className="material-symbols-rounded text-base font-light text-[#545FFF]">
                        <div className="w-4 h-4 flex items-center justify-center">
                          <img src={Time} />
                        </div>
                      </span>
                      <span className="text-[11px] text-[#515E5B] leading-[1.27em]">
                        {store.time}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="material-symbols-rounded text-base font-light text-[rgba(54,63,61,0.4)]">
                        <div className="w-4 h-4 flex items-center justify-center">
                          <img src={Locate} />
                        </div>
                      </span>
                      <span className="text-[11px] text-[#515E5B] leading-[1.27em]">
                        {store.distance}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {storeIndex < stores.length - 1 && (
                <div className="w-[100%] h-[3px] bg-[#E5F5F1]" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileHomePage;
