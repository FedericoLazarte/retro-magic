import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductDetails from "../ProductDetails/ProductDetails";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firestore/config";
import { readProduct } from "../../../services/productService";

function ProductDetailsContainer() {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    readProduct(id)
      .then((data) => {
        if (data) {
          setCard(data);
        } else {
          console.log("No se encontró el producto.");
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p>Cargando detalle del producto...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <>{card ? <ProductDetails {...card} /> : <p>Producto no encontrado</p>}</>
  );
}

export default ProductDetailsContainer;
