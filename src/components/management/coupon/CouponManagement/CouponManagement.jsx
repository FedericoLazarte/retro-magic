import { useEffect, useState } from "react";
import {
  readCoupons,
  deleteCoupon,
} from "../../../../services/couponService.js";
import CouponList from "../CouponList/CouponList";
import CouponFormContainer from "../../form/coupon/CouponFormContainer/CouponFormContainer";
import Button from "../../../ui/Button/Button";
import { useNavigate } from "react-router-dom";

function CouponManagement() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formStatus, setFormStatus] = useState("typing");
  const navigate = useNavigate();

  const loadCoupons = async () => {
    setLoading(true);
    try {
      setCoupons(await readCoupons());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  useEffect(() => {
    if (showForm) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [showForm]);

  const handleAdd = () => {
    setFormStatus("typing");
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setFormStatus("typing");
  };

  const handleSuccess = async () => {
    const data = await readCoupons();
    setCoupons(data);
    setTimeout(() => {
      setShowForm(false);
      setFormStatus("typing");
    }, 2000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este cupón?")) return;
    try {
      await deleteCoupon(id);
      setCoupons((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      alert("No se pudo eliminar el cupón.");
    }
  };

  const handleBack = () => {
    navigate("/management");
  };

  if (loading) return <p>Cargando cupones...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <div style={{ marginTop: "2rem" }}>
        <Button type="button" onClick={handleBack}>
          {" "}
          &lt;{" "}
        </Button>
      </div>
      <h1>Gestión de cupones</h1>

      {!showForm && <Button onClick={handleAdd}>+ Agregar cupón</Button>}

      {showForm && (
        <>
          <h2>Nuevo cupón</h2>
          <CouponFormContainer
            onSuccess={handleSuccess}
            onStatusChange={setFormStatus}
          />
          {formStatus !== "success" && (
            <Button onClick={handleClose}>Cancelar</Button>
          )}
        </>
      )}

      <CouponList coupons={coupons} onDelete={handleDelete} />
    </>
  );
}

export default CouponManagement;
