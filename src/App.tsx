import { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import DashboardPage from "./pages/DashboardPage";
import MyPage from "./pages/MyPage";
import { CartProvider } from "./contexts/CartContext";
import { WishlistProvider } from "./contexts/WishlistContext";
import "./App.css";
import MobileHomePage from "./mobilePages/MobileHomePage";
import MobileStoreDetailPage from "./mobilePages/MobileStoreDetailPage";
import MobileCartPage from "./mobilePages/MobileCartPage";
import MobileOrderCompletePage from "./mobilePages/MobileOrderCompletePage";
import MobileOrderHistoryPage from "./mobilePages/MobileOrderHistoryPage";
import MobileLayout from "./layouts/MobileLayout";
import MerchantLayout from "./layouts/MerchantLayout";
import MerchantHomePage from "./mobilePages/MerchantHomePage";
import MerchantStoreRegisterPage from "./mobilePages/MerchantStoreRegisterPage";
import MerchantProductsPage from "./mobilePages/MerchantProductsPage";
import MerchantProductAddPage from "./mobilePages/MerchantProductAddPage";
import MerchantOrdersPage from "./mobilePages/MerchantOrdersPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },
          {
            path: "/mypage",
            element: <MyPage />,
          },
        ],
      },
      {
        path: "/sign-in/*",
        element: <SignInPage />,
      },
      {
        path: "/sign-up/*",
        element: <SignUpPage />,
      },
    ],
  },
]);

const isMobileDevice = () => {
  const userAgent = navigator.userAgent.toLowerCase();
  const mobileKeywords = [
    "android",
    "webos",
    "iphone",
    "ipad",
    "ipod",
    "blackberry",
    "windows phone",
  ];

  const isMobileUA = mobileKeywords.some((keyword) =>
    userAgent.includes(keyword)
  );

  const isMobileScreen = window.innerWidth <= 768;

  return isMobileUA || isMobileScreen;
};

function App() {
  const [isMobile, setIsMobile] = useState(isMobileDevice());

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(isMobileDevice());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mobileRouter = createBrowserRouter([
    {
      path: "/",
      element: <MobileLayout />,
      children: [
        {
          index: true,
          element: <MobileHomePage />,
        },
        {
          path: "/store/:storeId",
          element: <MobileStoreDetailPage />,
        },
        {
          path: "/cart",
          element: <MobileCartPage />,
        },
        {
          path: "/order-complete",
          element: <MobileOrderCompletePage />,
        },
        {
          path: "/orders",
          element: <MobileOrderHistoryPage />,
        },
      ],
    },
    {
      path: "/merchant",
      element: <MerchantLayout />,
      children: [
        {
          index: true,
          element: <MerchantHomePage />,
        },
        {
          path: "/merchant/store-register",
          element: <MerchantStoreRegisterPage />,
        },
        {
          path: "/merchant/products",
          element: <MerchantProductsPage />,
        },
        {
          path: "/merchant/product-add",
          element: <MerchantProductAddPage />,
        },
        {
          path: "/merchant/orders",
          element: <MerchantOrdersPage />,
        },
      ],
    },
  ]);

  if (isMobile) {
    return (
      <CartProvider>
        <WishlistProvider>
          <RouterProvider router={mobileRouter} />
        </WishlistProvider>
      </CartProvider>
    );
  }

  return (
    <CartProvider>
      <WishlistProvider>
        <RouterProvider router={router} />
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
