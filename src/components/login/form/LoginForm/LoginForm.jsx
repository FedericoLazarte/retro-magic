import { Link } from "react-router-dom";
import styles from "./LoginForm.module.css";
import Button from "../../../ui/Button/Button";

function LoginForm({
  dataForm,
  onSubmit,
  onChangeData,
  status,
  isFormValid,
  error,
}) {
  const isSubmitting = status === "submitting";

  if (status === "success") {
    return <p className={styles.success}>¡Inicio de sesión exitoso!</p>;
  }

  return (
    <div className={styles.container}>
      <h2>Iniciar Sesión</h2>

      <form className={styles.contactForm} onSubmit={onSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="email">Correo electrónico:</label>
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
            placeholder="Ingrese su contraseña..."
            onChange={onChangeData}
            disabled={isSubmitting}
            required
          />
        </div>

        {error && <p className={styles.error}>Error: {error}</p>}

        <Button disabled={!isFormValid || isSubmitting} type="submit">
          {isSubmitting ? "Ingresando..." : "Ingresar"}
        </Button>

        <p className={styles.link}>
          ¿No tenés una cuenta? <Link to="/register">Registrate aquí</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginForm;
