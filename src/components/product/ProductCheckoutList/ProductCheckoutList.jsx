import ProductCheckout from "../ProductCheckout/ProductCheckout.jsx";
import Button from "../../ui/Button/Button";
import styles from "./ProductCheckoutList.module.css";

function ProductCheckoutList({
  cart,
  total,
  discount,
  appliedCoupon,
  couponCode,
  couponError,
  onChangeCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onBuy,
  onToCart,
}) {
  return (
    <>
      <div>
        {cart.map((c) => (
          <ProductCheckout key={c.id} product={c} />
        ))}
      </div>

      <div className={styles.couponBox}>
        <form className={styles.couponForm} onSubmit={onApplyCoupon}>
          <input
            type="text"
            placeholder="Ingresá tu código de cupón"
            value={couponCode}
            onChange={(e) => onChangeCoupon(e.target.value)}
            className={styles.couponInput}
          />
          <Button type="submit">Aplicar</Button>
        </form>

        {couponError && <p className={styles.couponError}>{couponError}</p>}

        {appliedCoupon && (
          <div className={styles.couponApplied}>
            <span>
              Cupón <b>{appliedCoupon.code}</b> aplicado (
              {appliedCoupon.discount}% off)
            </span>
            <button
              type="button"
              className={styles.couponRemove}
              onClick={onRemoveCoupon}
            >
              Quitar
            </button>
          </div>
        )}
      </div>

      {appliedCoupon && (
        <p className={styles.discountLine}>
          Descuento: -${discount.toLocaleString("es-AR")}
        </p>
      )}
      <p className={styles.total}>Total: ${total.toLocaleString("es-AR")}</p>

      <div className={styles.btnContainer}>
        <Button onClick={onBuy} type="button">
          Comprar
        </Button>
        <Button onClick={onToCart} type="button">
          Volver al carrito
        </Button>
      </div>
    </>
  );
}

export default ProductCheckoutList;
