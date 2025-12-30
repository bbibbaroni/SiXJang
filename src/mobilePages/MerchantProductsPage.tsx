import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  isAvailable: boolean;
}

const MerchantProductsPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "갈치", price: 8000, isAvailable: true },
    { id: 2, name: "활 문어", price: 22000, isAvailable: true },
    { id: 3, name: "도미", price: 26000, isAvailable: true },
    { id: 4, name: "대하(1KG)", price: 20000, isAvailable: false },
  ]);

  const toggleAvailability = (id: number) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, isAvailable: !p.isAvailable } : p
      )
    );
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
          상품 관리
        </h1>
      </header>

      {/* Content */}
      <div className="flex flex-col gap-4 px-4 py-4">
        {/* Add Product Button */}
        <button
          onClick={() => navigate("/merchant/product-add")}
          className="w-full bg-[#545FFF] text-white text-xl font-bold rounded-2xl p-5 shadow-sm active:bg-[#4349CC] transition-colors flex items-center justify-center gap-2"
        >
          <span className="material-symbols-rounded text-3xl">add_circle</span>
          <span>상품 추가</span>
        </button>

        {/* Products List */}
        <div className="flex flex-col gap-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#141414] mb-1">
                    {product.name}
                  </h3>
                  <p className="text-lg text-[#363F3D]">
                    {product.price.toLocaleString()}원
                  </p>
                </div>
                <button
                  onClick={() => toggleAvailability(product.id)}
                  className={`px-4 py-2 rounded-xl text-base font-medium transition-colors ${
                    product.isAvailable
                      ? "bg-[#545FFF] text-white"
                      : "bg-[#E5F5F1] text-[#515E5B]"
                  }`}
                >
                  {product.isAvailable ? "판매중" : "품절"}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    navigate(`/merchant/product-edit/${product.id}`)
                  }
                  className="flex-1 bg-[#E5F5F1] text-[#363F3D] text-base font-medium rounded-xl p-3 active:bg-[#BDDAD3] transition-colors"
                >
                  수정
                </button>
                <button
                  onClick={() => {
                    if (confirm("정말 삭제하시겠습니까?")) {
                      setProducts(products.filter((p) => p.id !== product.id));
                    }
                  }}
                  className="flex-1 bg-[#FFE5E5] text-[#FF5757] text-base font-medium rounded-xl p-3 active:bg-[#FFCCCC] transition-colors"
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MerchantProductsPage;
