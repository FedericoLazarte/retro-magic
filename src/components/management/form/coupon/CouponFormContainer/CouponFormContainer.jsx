import { useEffect, useState } from "react";
import CouponForm from "../CouponForm/CouponForm.jsx";
import { createCoupon } from "../../../../../services/couponService.js";

function CouponFormContainer({ onSuccess, onStatusChange }) {
  const emptyForm = {
    code: "",
    discount: "",
  };

  const [dataForm, setDataForm] = useState(emptyForm);
  const [status, setStatus] = useState("typing");
  const [error, setError] = useState(null);

  useEffect(() => {
    setDataForm(emptyForm);
    setStatus("typing");
    setError(null);
  }, []);

  useEffect(() => {
    onStatusChange?.(status);
  }, [status, onStatusChange]);

  const isFormValid =
    dataForm.code.trim().length > 0 && Number(dataForm.discount) > 0;

  const handleChangeData = (e) => {
    const { name, value } = e.target;
    setDataForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setError(null);
    setStatus("submitting");

    try {
      await createCoupon({
        code: dataForm.code.trim(),
        discount: Number(dataForm.discount),
      });

      setStatus("success");
      onSuccess?.();
    } catch (err) {
      setError(err.message);
      setStatus("typing");
    }
  };

  return (
    <CouponForm
      dataForm={dataForm}
      onSubmit={handleSubmitForm}
      onChangeData={handleChangeData}
      status={status}
      isFormValid={isFormValid}
      error={error}
    />
  );
}

export default CouponFormContainer;
