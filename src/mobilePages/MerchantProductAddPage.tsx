import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MerchantProductAddPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.price) {
      alert("모든 필수 항목을 입력해주세요");
      return;
    }
    // TODO: API 연동
    console.log("상품 추가:", formData);
    alert("상품이 추가되었습니다!");
    navigate("/merchant/products");
  };

  return (
    <div className="w-full min-h-screen flex flex-col pt-[62px] bg-[#F0FBF8] relative pb-24">
      {/* Header */}
      <header className="absolute top-0 left-0 w-full flex items-center px-4 py-4 z-20 bg-[#F0FBF8]">
        <button
          onClick={() => navigate("/merchant/products")}
          className="text-[#363F3D] mr-3"
        >
          <span className="material-symbols-rounded text-3xl">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold text-[#141414] leading-[1.25em] tracking-[-0.01em]">
          상품 추가
        </h1>
      </header>

      {/* Form */}
      <div className="flex flex-col gap-5 px-4 py-4">
        {/* 상품명 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">
            상품명 <span className="text-[#FF5757]">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="상품 이름을 입력하세요"
            className="w-full p-4 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none"
          />
        </div>

        {/* 가격 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">
            가격 <span className="text-[#FF5757]">*</span>
          </label>
          <div className="relative">
            <input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              placeholder="0"
              className="w-full p-4 pr-12 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#515E5B]">
              원
            </span>
          </div>
        </div>

        {/* 상품 설명 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">상품 설명</label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="상품에 대한 설명을 입력하세요"
            rows={4}
            className="w-full p-4 text-lg bg-white rounded-xl border-2 border-[#E5F5F1] focus:border-[#545FFF] outline-none resize-none"
          />
        </div>

        {/* 사진 추가 */}
        <div className="flex flex-col gap-2">
          <label className="text-lg font-bold text-[#363F3D]">상품 사진</label>
          <button className="w-full bg-white rounded-xl border-2 border-dashed border-[#E5F5F1] p-8 active:bg-[#E5F5F1] transition-colors">
            <div className="flex flex-col items-center gap-2">
              <span className="material-symbols-rounded text-5xl text-[#515E5B]">
                add_photo_alternate
              </span>
              <span className="text-base text-[#515E5B]">사진 추가</span>
            </div>
          </button>
        </div>

        {/* 버튼 */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => navigate("/merchant/products")}
            className="flex-1 bg-white text-[#363F3D] text-xl font-bold rounded-2xl p-5 shadow-sm active:bg-[#E5F5F1] transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 bg-[#545FFF] text-white text-xl font-bold rounded-2xl p-5 shadow-sm active:bg-[#4349CC] transition-colors"
          >
            추가
          </button>
        </div>
      </div>
    </div>
  );
};

export default MerchantProductAddPage;
