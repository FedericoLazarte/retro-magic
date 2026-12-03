import styles from "./ProductForm.module.css";
import Button from "../../../../ui/Button/Button.jsx";

function ProductForm({
  dataForm,
  onSubmit,
  onChangeData,
  onChangeImage,
  status,
  isFormValid,
  isEditing,
  error,
}) {
  const isSubmitting = status === "submitting";

  if (status === "success") {
    return (
      <p className={styles.success}>¡Se envió el formulario correctamente!</p>
    );
  }

  return (
    <form className={styles.contactForm} onSubmit={onSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="id">ID:</label>
        <input
          type="text"
          id="id"
          name="id"
          value={dataForm.id}
          placeholder="Ingrese el ID del producto. Ej: carta-001"
          onChange={onChangeData}
          disabled={isSubmitting || isEditing}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={dataForm.name}
          required
          placeholder="Ingrese el nombre..."
          onChange={onChangeData}
          disabled={isSubmitting}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="description">Descripción:</label>
        <input
          type="text"
          id="description"
          name="description"
          value={dataForm.description}
          required
          placeholder="Ingrese la descripción de la carta..."
          disabled={isSubmitting}
          onChange={onChangeData}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="type">Tipo de carta:</label>
        <input
          type="text"
          name="type"
          id="type"
          value={dataForm.type}
          placeholder="Ingrese el tipo de carta. Ej: Combate/Trampa/etc..."
          onChange={onChangeData}
          disabled={isSubmitting}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="stock">Stock:</label>
        <input
          type="number"
          id="stock"
          name="stock"
          value={dataForm.stock}
          placeholder="Ingrese la cantidad de cartas. Ej: 10"
          onChange={onChangeData}
          disabled={isSubmitting}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="element">Elemento:</label>
        <input
          type="text"
          id="element"
          name="element"
          value={dataForm.element}
          placeholder="Ingrese el elemento de la carta. Ej: Fuego/Mágico/etc"
          onChange={onChangeData}
          disabled={isSubmitting}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="rank">Ranking:</label>
        <input
          type="number"
          id="rank"
          name="rank"
          value={dataForm.rank}
          placeholder="Ingrese el ranking de la carta. Ej: 4"
          onChange={onChangeData}
          disabled={isSubmitting}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="price">Precio:</label>
        <input
          type="number"
          id="price"
          name="price"
          value={dataForm.price}
          placeholder="Ingrese el precio de la carta. Ej: 500"
          onChange={onChangeData}
          disabled={isSubmitting}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="discount" className={styles.checkboxLabel}>
          <input
            type="checkbox"
            id="discount"
            name="discount"
            checked={dataForm.discount}
            onChange={onChangeData}
            disabled={isSubmitting}
            className={styles.checkbox}
          />
          <span>¿En oferta?</span>
        </label>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="urlImg">Carta:</label>
        <input
          type="file"
          id="urlImg"
          name="urlImg"
          placeholder="Ingrese una imagen de la carta"
          onChange={onChangeImage}
          disabled={isSubmitting}
          required={!isEditing}
        />
      </div>
      {error && <p className={styles.error}>Error: {error}</p>}
      <Button disabled={!isFormValid || isSubmitting} type="submit">
        {isEditing ? "Actualizar" : "Enviar"}
      </Button>
    </form>
  );
}

export default ProductForm;
