import styles from "./CouponForm.module.css";
import Button from "../../../../ui/Button/Button.jsx";

function CouponForm({
  dataForm,
  onSubmit,
  onChangeData,
  status,
  isFormValid,
  error,
}) {
  const isSubmitting = status === "submitting";

  if (status === "success") {
    return (
      <p className={styles.success}>¡Se envió el formulario correctamente!</p>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="code">Código:</label>
        <input
          type="text"
          id="code"
          name="code"
          value={dataForm.code}
          placeholder="Ingrese el código del cupón. Ej: DESCUENTO10"
          onChange={onChangeData}
          disabled={isSubmitting}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="discount">Descuento (%):</label>
        <input
          type="number"
          id="discount"
          name="discount"
          value={dataForm.discount}
          placeholder="Ingrese el porcentaje. Ej: 10"
          onChange={onChangeData}
          disabled={isSubmitting}
          required
        />
      </div>
      {error && <p className={styles.error}>Error: {error}</p>}
      <Button disabled={!isFormValid || isSubmitting} type="submit">
        Enviar
      </Button>
    </form>
  );
}

export default CouponForm;
