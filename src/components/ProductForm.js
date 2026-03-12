import { useState } from 'react';
import { useProducts } from '../context/ProductContext';

const emptyForm = {
  name: '',
  price: '',
  category: '',
  description: '',
};

function ProductForm() {
  const { handleAdd } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };
  

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required.';
    }

    const price = parseFloat(formData.price);
    if (!formData.price) {
      newErrors.price = 'Price is required.';
    } else if (isNaN(price) || price <= 0) {
      newErrors.price = 'Price must be a positive number.';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await handleAdd({
      name: formData.name.trim(),
      price: parseFloat(formData.price),
      category: formData.category.trim(),
      description: formData.description.trim(),
    });

    setFormData(emptyForm);
    setErrors({});
    setIsOpen(false);
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setErrors({});
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button className="btn btn--primary" type="button" onClick={() => setIsOpen(true)}>
        + Add Product
      </button>
    );
  }

  return (
    <div className="form-card">
      <div className="form-card__header">
        <h3 className="form-card__title">New Product</h3>
        <button className="form-card__close" type="button" onClick={handleCancel}>✕</button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">

          <div className="field">
            <label className="field__label" htmlFor="name">Product Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              className={`field__input ${errors.name ? 'field__input--error' : ''}`}
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Wireless Mouse"
            />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="price">Price (USD) *</label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              className={`field__input ${errors.price ? 'field__input--error' : ''}`}
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
            />
            {errors.price && <span className="field__error">{errors.price}</span>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="category">Category *</label>
            <input
              id="category"
              name="category"
              type="text"
              className={`field__input ${errors.category ? 'field__input--error' : ''}`}
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Electronics"
            />
            {errors.category && <span className="field__error">{errors.category}</span>}
          </div>

          <div className="field field--full">
            <label className="field__label" htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              className="field__input field__textarea"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief product description..."
              rows={3}
            />
          </div>

        </div>

        <div className="form-card__actions">
          <button type="button" className="btn btn--ghost" onClick={handleCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary">
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;