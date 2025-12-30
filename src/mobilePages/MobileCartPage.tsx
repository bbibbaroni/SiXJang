import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import Search from "../assets/mobile/Search.svg";
import Notifycations from "../assets/mobile/Notifycat.svg";

const MobileCartPage = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getTotalPrice, getTotalItems } =
    useCart();

  const formatPrice = (price: number) => {
    return price.toLocaleString("ko-KR");
  };

  const handleQuantityChange = (
    id: number,
    currentQuantity: number,
    change: number
  ) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      updateQuantity(id, newQuantity);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F0FBF8] pb-32">
      {/* Header */}
      <header className="sticky top-0 left-0 w-full flex justify-between items-center px-4 py-4 bg-[#F0FBF8] z-20 border-b border-[#E5F5F1]">
        <h1 className="text-2xl font-bold text-[#141414] leading-[1.2em] tracking-[-0.02em]">
          장바구니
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

      {/* Cart Content */}
      {cart.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4">
          <span className="material-symbols-rounded text-6xl text-[rgba(54,63,61,0.3)]">
            shopping_cart
          </span>
          <p className="text-lg text-[rgba(54,63,61,0.6)] text-center">
            장바구니가 비어있습니다
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-[#545FFF] text-white text-base font-medium rounded-lg"
          >
            쇼핑 시작하기
          </button>
        </div>
      ) : (
        <div className="flex flex-col flex-1">
          {/* Cart Items */}
          <div className="flex flex-col gap-3 p-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-4 bg-white rounded-lg shadow-[0px_0px_2px_0px_rgba(20,20,20,0.1)]"
              >
                {/* Product Image */}
                <div className="w-20 h-20 bg-[#E5F5F1] rounded-lg overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="flex flex-col flex-1 gap-2">
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-base font-bold text-[#141414] leading-[1.25em]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[rgba(20,20,20,0.6)]">
                        {item.vendor} · {item.market}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[rgba(54,63,61,0.4)] p-1"
                    >
                      <span className="material-symbols-rounded text-xl">
                        close
                      </span>
                    </button>
                  </div>

                  <div className="flex justify-between items-center">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity, -1)
                        }
                        className="w-7 h-7 flex items-center justify-center bg-[#E5F5F1] rounded-md"
                      >
                        <span className="material-symbols-rounded text-lg text-[#363F3D]">
                          remove
                        </span>
                      </button>
                      <span className="text-base font-medium text-[#363F3D] w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity, 1)
                        }
                        className="w-7 h-7 flex items-center justify-center bg-[#E5F5F1] rounded-md"
                      >
                        <span className="material-symbols-rounded text-lg text-[#363F3D]">
                          add
                        </span>
                      </button>
                    </div>

                    {/* Price */}
                    <span className="text-base font-bold text-[#141414]">
                      {formatPrice(item.price * item.quantity)}원
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Summary */}
          <div className="mt-auto sticky bottom-20 left-0 w-full bg-white border-t border-[#E5F5F1] p-4">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#515E5B]">
                  총 {getTotalItems()}개 상품
                </span>
                <span className="text-xl font-bold text-[#141414]">
                  {formatPrice(getTotalPrice())}원
                </span>
              </div>
              <button
                onClick={() => navigate("/order-complete")}
                className="w-full py-4 bg-[#545FFF] text-white text-lg font-bold rounded-lg"
              >
                주문하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileCartPage;
