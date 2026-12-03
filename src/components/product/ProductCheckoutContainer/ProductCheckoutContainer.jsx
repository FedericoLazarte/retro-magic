import { useState } from "react";
import { useCart } from "../../../context/CartContext";
import { useNavigate } from "react-router-dom";
import ProductCheckoutList from "../ProductCheckoutList/ProductCheckoutList.jsx";
import { readCouponByCode } from "../../../services/couponService";

function ProductCheckoutContainer() {
  const { cart, getCartTotal, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState(null);

  const total = getCartTotal();
  const discount = appliedCoupon ? (total * appliedCoupon.discount) / 100 : 0;
  const finalTotal = total - discount;

  const navigate = useNavigate();

  const handleToCart = () => navigate("/cart");

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    setCouponError(null);
    setAppliedCoupon(null);

    const code = couponCode.trim();
    if (!code) return;

    try {
      const coupon = await readCouponByCode(code);

      if (!coupon) {
        setCouponError("El cupón no existe.");
        return;
      }

      setAppliedCoupon(coupon);
      setCouponCode("");
    } catch (err) {
      setCouponError(err.message);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const handleBuy = () => {
    alert("Compra realizada con éxito.");
    clearCart();
    navigate("/");
  };

  return (
    <ProductCheckoutList
      cart={cart}
      total={finalTotal}
      discount={discount}
      appliedCoupon={appliedCoupon}
      couponCode={couponCode}
      couponError={couponError}
      onChangeCoupon={setCouponCode}
      onApplyCoupon={handleApplyCoupon}
      onRemoveCoupon={handleRemoveCoupon}
      onBuy={handleBuy}
      onToCart={handleToCart}
    />
  );
}

export default ProductCheckoutContainer;
