import { Outlet, useNavigate, useLocation } from "react-router-dom";

export default function MerchantLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/merchant") {
      return location.pathname === "/merchant";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="main-layout">
      <Outlet />
      <nav className="fixed bottom-2 left-0 w-full flex justify-center gap-4 px-6 py-2 bg-[#F0FBF8] z-20">
        <button
          onClick={() => navigate("/merchant")}
          className="flex flex-col justify-center items-center py-1.5 px-3"
        >
          <span
            className={`material-symbols-rounded text-[32px] font-light ${
              isActive("/merchant") &&
              !isActive("/merchant/products") &&
              !isActive("/merchant/orders")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            store
          </span>
          <span
            className={`text-[9px] text-center leading-[1.33em] ${
              isActive("/merchant") &&
              !isActive("/merchant/products") &&
              !isActive("/merchant/orders")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            홈
          </span>
        </button>
        <button
          onClick={() => navigate("/merchant/products")}
          className="flex flex-col justify-center items-center py-1.5 px-3"
        >
          <span
            className={`material-symbols-rounded text-[32px] font-light ${
              isActive("/merchant/products")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            inventory_2
          </span>
          <span
            className={`text-[9px] text-center leading-[1.33em] ${
              isActive("/merchant/products")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            상품
          </span>
        </button>
        <button
          onClick={() => navigate("/merchant/orders")}
          className="flex flex-col justify-center items-center py-1.5 px-3"
        >
          <span
            className={`material-symbols-rounded text-[32px] font-light ${
              isActive("/merchant/orders")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            receipt_long
          </span>
          <span
            className={`text-[9px] text-center leading-[1.33em] ${
              isActive("/merchant/orders")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            주문
          </span>
        </button>
        <button
          onClick={() => navigate("/")}
          className="flex flex-col justify-center items-center py-1.5 px-3"
        >
          <span className="material-symbols-rounded text-[32px] font-light text-[rgba(54,63,61,0.4)]">
            logout
          </span>
          <span className="text-[9px] text-[rgba(54,63,61,0.4)] text-center leading-[1.33em]">
            고객모드
          </span>
        </button>
      </nav>
    </div>
  );
}
