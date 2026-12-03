import { useEffect, useState } from "react";
import ProductForm from "../ProductForm/ProductForm.jsx";
import {
  createProduct,
  updateProduct,
} from "../../../../../services/productService.js";

function ProductFormContainer({ initialData, onSuccess, onStatusChange }) {
  const emptyForm = {
    id: "",
    name: "",
    description: "",
    type: "",
    stock: "",
    element: "",
    rank: "",
    price: "",
    discount: false,
  };

  const [dataForm, setDataForm] = useState(emptyForm);
  const [status, setStatus] = useState("typing");
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState(null);

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setDataForm({
        id: initialData.id ?? "",
        name: initialData.name ?? "",
        description: initialData.description ?? "",
        type: initialData.type ?? "",
        stock: initialData.stock ?? "",
        element: initialData.element ?? "",
        rank: initialData.rank ?? "",
        price: initialData.price ?? "",
        discount: initialData.discount ?? false,
      });
    } else {
      setDataForm(emptyForm);
    }
    setImageFile(null);
    setStatus("typing");
    setError(null);
  }, [initialData]);

  useEffect(() => {
    onStatusChange?.(status);
  }, [status, onStatusChange]);

  const textFields = ["name", "description", "type", "element"];
  const numberFields = ["stock", "rank", "price"];

  const isFormValid =
    textFields.every((f) => dataForm[f].length > 0) &&
    numberFields.every((f) => Number(dataForm[f]) > 0);

  const handleChangeData = (e) => {
    const { name, value, type, checked } = e.target;
    setDataForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleChangeImage = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setError(null);

    if (!imageFile && !isEditing) {
      alert("Por favor, selecciona una imagen para el producto");
      return;
    }
    setStatus("submitting");

    try {
      let urlImg = initialData?.urlImg ?? null;

      if (imageFile) {
        const apiKey = import.meta.env.VITE_API_KEY;
        const formData = new FormData();
        formData.append("image", imageFile);

        const response = await fetch(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          { method: "POST", body: formData },
        );
        const dataImgbb = await response.json();

        if (!dataImgbb.success) {
          throw new Error("La subida de la imagen a Imgbb falló.");
        }
        urlImg = dataImgbb.data.url;
      }

      const newProduct = { ...dataForm, urlImg };

      if (isEditing) {
        await updateProduct(initialData.id, newProduct);
      } else {
        const created = await createProduct(newProduct);
        if (!created) throw new Error("Ya existe un producto con ese ID.");
      }

      setStatus("success");
      onSuccess?.();
    } catch (err) {
      setError(err.message);
      setStatus("typing");
    }
  };

  return (
    <ProductForm
      dataForm={dataForm}
      onSubmit={handleSubmitForm}
      onChangeData={handleChangeData}
      onChangeImage={handleChangeImage}
      status={status}
      isFormValid={isFormValid}
      isEditing={isEditing}
      error={error}
    />
  );
}

export default ProductFormContainer;
