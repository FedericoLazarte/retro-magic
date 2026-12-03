import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "../../../context/AuthContext";
import LoginForm from "../form/LoginForm/LoginForm";

function LoginContainer() {
  const [dataForm, setDataForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("typing");
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (status === "success" && user) {
      const timer = setTimeout(() => {
        navigate(user.rol === "admin" ? "/management" : "/");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [status, user, navigate]);

  const isFormValid =
    dataForm.email.trim().length > 0 && dataForm.password.length > 0;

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
      await signInWithEmailAndPassword(
        auth,
        dataForm.email.trim(),
        dataForm.password,
      );
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("typing");
    }
  };

  return (
    <LoginForm
      dataForm={dataForm}
      onSubmit={handleSubmitForm}
      onChangeData={handleChangeData}
      status={status}
      isFormValid={isFormValid}
      error={error}
    />
  );
}

export default LoginContainer;
