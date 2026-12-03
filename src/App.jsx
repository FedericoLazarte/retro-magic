import { Route, Routes } from "react-router-dom";
import "./App.css";
import Layout from "./components/layout/Layout/Layout";
import Home from "./pages/Home/Home.jsx";
import Details from "./pages/Details/Details.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import Products from "./pages/Products/Products";
import ProductManagement from "./components/management/product/ProductManagement/ProductManagement.jsx";
import CouponManagement from "./components/management/coupon/CouponManagement/CouponManagement.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/management" element={<ProductManagement />} />
          <Route path="/management-coupons" element={<CouponManagement />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
