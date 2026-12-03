import { Route, Routes } from "react-router-dom";
import "./App.css";
import Layout from "./components/layout/Layout/Layout";
import Home from "./pages/Home/Home.jsx";
import Details from "./pages/Details/Details.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import Products from "./pages/Products/Products";
import ManagementPanel from "./components/management/ManagementPanel/ManagementPanel.jsx";
import ProductManagement from "./components/management/product/ProductManagement/ProductManagement.jsx";
import CouponManagement from "./components/management/coupon/CouponManagement/CouponManagement.jsx";
import LoginContainer from "./components/login/LoginContainer/LoginContainer";
import RegisterContainer from "./components/register/RegisterContainer/RegisterContainer";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />

          <Route
            path="/management"
            element={
              <ProtectedRoute permittedRoles={["admin"]}>
                <ManagementPanel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/management/products"
            element={
              <ProtectedRoute permittedRoles={["admin"]}>
                <ProductManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/management/coupons"
            element={
              <ProtectedRoute permittedRoles={["admin"]}>
                <CouponManagement />
              </ProtectedRoute>
            }
          />

          <Route path="/details/:id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<LoginContainer />} />
          <Route path="/register" element={<RegisterContainer />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
