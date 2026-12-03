import styles from "./CouponList.module.css";
import Button from "../../../ui/Button/Button";

function CouponList({ coupons, onDelete }) {
  if (coupons.length === 0) {
    return <p className={styles.empty}>No hay cupones cargados.</p>;
  }

  return (
    <ul className={styles.list}>
      {coupons.map((c) => (
        <li key={c.id} className={styles.card}>
          <div className={styles.info}>
            <h3 className={styles.code}>{c.code}</h3>
            <div className={styles.details}>
              <span>
                <strong>Descuento:</strong> {c.discount}%
              </span>
            </div>
          </div>
          <div className={styles.btnContainer}>
            <Button type="button" onClick={() => onDelete(c.id)}>
              Eliminar
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default CouponList;
