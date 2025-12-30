import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function MobileLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { getTotalItems } = useCart();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="main-layout">
      <Outlet />
      <nav className="fixed bottom-2 left-0 w-full flex justify-center gap-4 px-6 py-2 bg-[#F0FBF8] z-20">
        <button
          onClick={() => navigate("/")}
          className="flex flex-col justify-center items-center py-1.5 px-3"
        >
          <span
            className={`material-symbols-rounded text-[32px] font-light ${
              isActive("/") && !isActive("/cart")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            home
          </span>
          <span
            className={`text-[9px] text-center leading-[1.33em] ${
              isActive("/") && !isActive("/cart")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            홈
          </span>
        </button>
        <button
          onClick={() => navigate("/cart")}
          className="flex flex-col justify-center items-center py-1.5 px-3 relative"
        >
          <span
            className={`material-symbols-rounded text-[32px] font-light ${
              isActive("/cart") ? "text-[#363F3D]" : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            shopping_bag_speed
          </span>
          {getTotalItems() > 0 && (
            <div className="absolute top-1 right-1 w-5 h-5 bg-[#FF5757] rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">
                {getTotalItems() > 99 ? "99+" : getTotalItems()}
              </span>
            </div>
          )}
          <span
            className={`text-[9px] text-center leading-[1.33em] ${
              isActive("/cart") ? "text-[#363F3D]" : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            장바구니
          </span>
        </button>
        <button
          onClick={() => navigate("/orders")}
          className="flex flex-col justify-center items-center py-1.5 px-3"
        >
          <span
            className={`material-symbols-rounded text-[32px] font-light ${
              isActive("/orders")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            receipt_long
          </span>
          <span
            className={`text-[9px] text-center leading-[1.33em] ${
              isActive("/orders")
                ? "text-[#363F3D]"
                : "text-[rgba(54,63,61,0.4)]"
            }`}
          >
            주문내역
          </span>
        </button>
        <button
          onClick={() => navigate("/merchant")}
          className="flex flex-col justify-center items-center py-1.5 px-3"
        >
          <span className="material-symbols-rounded text-[32px] font-light text-[rgba(54,63,61,0.4)]">
            store
          </span>
          <span className="text-[9px] text-[rgba(54,63,61,0.4)] text-center leading-[1.33em]">
            상인모드
          </span>
        </button>
      </nav>
    </div>
  );
}
