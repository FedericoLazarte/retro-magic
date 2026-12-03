import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import RegisterForm from "../form/RegisterForm/RegisterForm";

function RegisterContainer() {
  const [dataForm, setDataForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("typing");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const isFormValid =
    dataForm.email.trim().length > 0 && dataForm.password.length >= 6;

  const handleChangeData = (e) => {
    const { name, value } = e.target;
    setDataForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setError(null);
    setStatus("submitting");

    try {
      const auth = getAuth();
      await createUserWithEmailAndPassword(
        auth,
        dataForm.email.trim(),
        dataForm.password,
      );

      setStatus("success");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        const wantsToLogin = window.confirm(
          "Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?",
        );

        if (wantsToLogin) {
          navigate("/login");
        } else {
          navigate("/");
        }
        setStatus("typing");
        return;
      }

      setError(
        "Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.",
      );
      setStatus("typing");
    }
  };

  return (
    <RegisterForm
      dataForm={dataForm}
      onSubmit={handleSubmitForm}
      onChangeData={handleChangeData}
      status={status}
      isFormValid={isFormValid}
      error={error}
    />
  );
}

export default RegisterContainer;
