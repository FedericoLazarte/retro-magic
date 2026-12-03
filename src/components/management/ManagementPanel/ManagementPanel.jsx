import { useNavigate } from "react-router-dom";
import Button from "../../ui/Button/Button";
import styles from "./ManagementPanel.module.css";

function ManagementPanel() {
  const navigate = useNavigate();

  return (
    <div className={styles.panel}>
      <h1>Panel de administración</h1>

      <div className={styles.cards}>
        <div className={styles.card}>
          <h2>Productos</h2>
          <p>Crear, editar y eliminar productos del catálogo.</p>
          <Button onClick={() => navigate("/management/products")}>
            Gestionar productos
          </Button>
        </div>

        <div className={styles.card}>
          <h2>Cupones</h2>
          <p>Crear y eliminar cupones de descuento.</p>
          <Button onClick={() => navigate("/management/coupons")}>
            Gestionar cupones
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ManagementPanel;
