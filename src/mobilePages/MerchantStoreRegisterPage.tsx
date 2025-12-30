import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MerchantStoreRegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    storeName: "",
    description: "",
    category: "밥",
    phone: "",
    openTime: "09:00",
    closeTime: "18:00",
    deliveryAvailable: true,
    pickupAvailable: true,
  });

  const categories = [
    "밥",
    "분식",
    "간식",
    "안주",
    "해산물",
    "채소",
    "과일",
    "정육",
  ];

  const handleSubmit = () => {
    // TODO: API 연동
    console.log("점포 등록:", formData);
    alert("점포가 등록되었습니다!");
    navigate("/merchant");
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
          점포 등록
        </h1>
      </header>

      {/* Form */}
      <div className="flex flex-col gap-5 px-4 py-4">
        {/* 점포명 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">점포명</label>
          <input
            type="text"
            value={formData.storeName}
            onChange={(e) =>
              setFormData({ ...formData, storeName: e.target.value })
            }
            placeholder="점포 이름을 입력하세요"
            className="w-full p-4 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none"
          />
        </div>

        {/* 점포 소개 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">점포 소개</label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="점포를 소개해주세요"
            rows={4}
            className="w-full p-4 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none resize-none"
          />
        </div>

        {/* 카테고리 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">카테고리</label>
          <div className="grid grid-cols-4 gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFormData({ ...formData, category: cat })}
                className={`p-3 text-base font-medium rounded-xl transition-colors ${
                  formData.category === cat
                    ? "bg-[#545FFF] text-white"
                    : "bg-white text-[#515E5B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 전화번호 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">전화번호</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            placeholder="010-1234-5678"
            className="w-full p-4 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none"
          />
        </div>

        {/* 영업시간 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">영업시간</label>
          <div className="flex items-center gap-3">
            <input
              type="time"
              value={formData.openTime}
              onChange={(e) =>
                setFormData({ ...formData, openTime: e.target.value })
              }
              className="flex-1 p-4 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none"
            />
            <span className="text-lg text-[#363F3D]">~</span>
            <input
              type="time"
              value={formData.closeTime}
              onChange={(e) =>
                setFormData({ ...formData, closeTime: e.target.value })
              }
              className="flex-1 p-4 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none"
            />
          </div>
        </div>

        {/* 서비스 옵션 */}
        <div className="flex flex-col gap-3">
          <label className="text-lg font-bold text-[#363F3D]">서비스</label>
          <div className="flex gap-3">
            <button
              onClick={() =>
                setFormData({
                  ...formData,
                  deliveryAvailable: !formData.deliveryAvailable,
                })
              }
              className={`flex-1 p-4 text-lg font-medium rounded-xl transition-colors ${
                formData.deliveryAvailable
                  ? "bg-[#545FFF] text-white"
                  : "bg-white text-[#515E5B]"
              }`}
            >
              배달
            </button>
            <button
              onClick={() =>
                setFormData({
                  ...formData,
                  pickupAvailable: !formData.pickupAvailable,
                })
              }
              className={`flex-1 p-4 text-lg font-medium rounded-xl transition-colors ${
                formData.pickupAvailable
                  ? "bg-[#545FFF] text-white"
                  : "bg-white text-[#515E5B]"
              }`}
            >
              찾아가기
            </button>
          </div>
        </div>

        {/* 등록 버튼 */}
        <button
          onClick={handleSubmit}
          className="w-full bg-[#545FFF] text-white text-xl font-bold rounded-2xl p-5 mt-4 shadow-sm active:bg-[#4349CC] transition-colors"
        >
          점포 등록하기
        </button>
      </div>
    </div>
  );
};

export default MerchantStoreRegisterPage;
