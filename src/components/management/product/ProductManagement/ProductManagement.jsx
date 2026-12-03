import { useEffect, useState } from "react";
import {
  readProducts,
  deleteProduct,
} from "../../../../services/productService.js";
import ProductList from "../ProductList/ProductList";
import ProductFormContainer from "../../form/product/ProductFormContainer/ProductFormContainer";
import Button from "../../../ui/Button/Button";
import { useNavigate } from "react-router-dom";

function ProductManagement() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formStatus, setFormStatus] = useState("typing");

  const navigate = useNavigate();

  const loadProducts = async () => {
    setLoading(true);
    try {
      setCards(await readProducts());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    if (showForm) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [showForm]);

  const handleAdd = () => {
    setEditing(null);
    setFormStatus("typing");
    setShowForm(true);
  };

  const handleEdit = (card) => {
    setEditing(card);
    setFormStatus("typing");
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditing(null);
    setFormStatus("typing");
  };

  const handleSuccess = async () => {
    const data = await readProducts();
    setCards(data);
    setTimeout(() => {
      setShowForm(false);
      setEditing(null);
      setFormStatus("typing");
    }, 2000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    try {
      await deleteProduct(id);
      setCards((prev) => prev.filter((c) => c.id !== id));
      if (editing?.id === id) handleClose();
    } catch (err) {
      alert("No se pudo eliminar el producto.");
    }
  };

  const handleBack = () => {
    navigate("/management");
  };

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <div style={{ marginTop: "2rem" }}>
        <Button onClick={handleBack}>← Volver al panel</Button>
      </div>
      <h1>Gestión de productos</h1>

      {!showForm && <Button onClick={handleAdd}>+ Agregar producto</Button>}

      {showForm && (
        <>
          <h2>{editing ? "Editar producto" : "Nuevo producto"}</h2>
          <ProductFormContainer
            initialData={editing}
            onSuccess={handleSuccess}
            onStatusChange={setFormStatus}
          />
          {formStatus !== "success" && (
            <div style={{ marginTop: "1rem" }}>
              <Button onClick={handleClose}>Cancelar</Button>
            </div>
          )}
        </>
      )}

      <ProductList cards={cards} onEdit={handleEdit} onDelete={handleDelete} />
    </>
  );
}

export default ProductManagement;
