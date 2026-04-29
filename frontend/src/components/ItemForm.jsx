import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const defaultValues = {
    name: "",
    category: "",
    weightSize: "",
    price: "",
    description: "",
    imageUrl: "",
  };

  const [formData, setFormData] = useState(() => ({
    ...defaultValues,
    ...(initialValues || {}),
    price: initialValues?.price ?? defaultValues.price,
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === "weightSize" ? value.replace(/\D/g, "") : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: formData.name,
      category: formData.category,
      weightSize: formData.weightSize,
      price: Number(formData.price),
      description: formData.description,
      imageUrl: formData.imageUrl,
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Weight/Size</label>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        name="weightSize"
        value={formData.weightSize}
        onChange={handleChange}
        required
      />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Image URL</label>
      <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;