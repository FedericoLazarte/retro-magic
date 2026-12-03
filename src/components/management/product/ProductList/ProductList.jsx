import styles from "./ProductList.module.css";
import Button from "../../../ui/Button/Button";

function ProductList({ cards, onEdit, onDelete }) {
  if (cards.length === 0) {
    return <p className={styles.empty}>No hay productos cargados.</p>;
  }

  return (
    <ul className={styles.list}>
      {cards.map((c) => (
        <li key={c.id} className={styles.card}>
          <img
            className={styles.photo}
            src={c.urlImg}
            alt={`Foto de ${c.name}`}
          />
          <div className={styles.info}>
            <h3 className={styles.name}>{c.name}</h3>
            <p className={styles.description}>{c.description}</p>
            <div className={styles.details}>
              <span>
                <strong>Elemento:</strong> {c.element}
              </span>
              <span>
                <strong>Tipo:</strong> {c.type}
              </span>
              <span>
                <strong>Rango:</strong> {c.rank}
              </span>
              <span>
                <strong>Stock:</strong> {c.stock}
              </span>
              <span>
                <strong>Precio:</strong> $
                {Number(c.price).toLocaleString("es-AR")}
              </span>
              <span>
                <strong>Oferta:</strong> {c.discount ? "Sí" : "No"}
              </span>
            </div>
          </div>
          <div className={styles.btnContainer}>
            <Button type="button" onClick={() => onEdit(c)}>
              Editar
            </Button>
            <Button type="button" onClick={() => onDelete(c.id)}>
              Eliminar
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ProductList;
