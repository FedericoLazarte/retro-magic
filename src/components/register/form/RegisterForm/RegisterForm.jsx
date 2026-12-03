import styles from "./RegisterForm.module.css";
import Button from "../../../ui/Button/Button";

function RegisterForm({
  dataForm,
  onSubmit,
  onChangeData,
  status,
  isFormValid,
  error,
}) {
  const isSubmitting = status === "submitting";

  if (status === "success") {
    return <p className={styles.success}>¡Cuenta creada correctamente!</p>;
  }

  return (
    <div className={styles.container}>
      <h2>Crear una nueva cuenta</h2>

      <form className={styles.contactForm} onSubmit={onSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="email">Correo Electrónico:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={dataForm.email}
            placeholder="Ingrese su correo..."
            onChange={onChangeData}
            disabled={isSubmitting}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={dataForm.password}
            placeholder="Mínimo 6 caracteres"
            onChange={onChangeData}
            disabled={isSubmitting}
            required
          />
        </div>

        {error && <p className={styles.error}>Error: {error}</p>}

        <Button disabled={!isFormValid || isSubmitting} type="submit">
          {isSubmitting ? "Registrando..." : "Registrarse"}
        </Button>
      </form>
    </div>
  );
}

export default RegisterForm;
