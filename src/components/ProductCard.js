import { useState } from 'react';
import { useProducts } from '../context/ProductContext';

function ProductCard({ product }) {
  const { handleEdit, handleDelete } = useProducts();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: product.name,
    price: String(product.price),
    category: product.category,
    description: product.description || '',
  });
  const [errors, setErrors] = useState({});
  const [showConfirm, setShowConfirm] = useState(false);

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

  const handleSave = async () => {
    if (!validate()) return;

    await handleEdit(product.id, {
      name: formData.name.trim(),
      price: parseFloat(formData.price),
      category: formData.category.trim(),
      description: formData.description.trim(),
    });

    setIsEditing(false);
    setErrors({});
  };

  const handleCancelEdit = () => {
    setFormData({
      name: product.name,
      price: String(product.price),
      category: product.category,
      description: product.description || '',
    });
    setErrors({});
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <article className="product-card product-card--editing">
        <div className="form-grid">

          <div className="field">
            <label className="field__label" htmlFor={`name-${product.id}`}>Name *</label>
            <input
              id={`name-${product.id}`}
              name="name"
              type="text"
              className={`field__input ${errors.name ? 'field__input--error' : ''}`}
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`price-${product.id}`}>Price *</label>
            <input
              id={`price-${product.id}`}
              name="price"
              type="number"
              min="0"
              step="0.01"
              className={`field__input ${errors.price ? 'field__input--error' : ''}`}
              value={formData.price}
              onChange={handleChange}
            />
            {errors.price && <span className="field__error">{errors.price}</span>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`category-${product.id}`}>Category *</label>
            <input
              id={`category-${product.id}`}
              name="category"
              type="text"
              className={`field__input ${errors.category ? 'field__input--error' : ''}`}
              value={formData.category}
              onChange={handleChange}
            />
            {errors.category && <span className="field__error">{errors.category}</span>}
          </div>



          <div className="field field--full">
            <label className="field__label" htmlFor={`desc-${product.id}`}>Description</label>
            <textarea
              id={`desc-${product.id}`}
              name="description"
              className="field__input field__textarea"
              value={formData.description}
              onChange={handleChange}
              rows={2}
            />
          </div>

        </div>

        <div className="product-card__edit-actions">
          <button className="btn btn--ghost btn--sm" type="button" onClick={handleCancelEdit}>
            Cancel
          </button>
          <button className="btn btn--primary btn--sm" type="button" onClick={handleSave}>
            Save
          </button>
        </div>
      </article>
    );
  }

  return (
      <article className="product-card">
      <div className="product-card__top">
        <span className="product-card__category">{product.category}</span>
        <div className="product-card__actions">
          <button
            className="action-btn action-btn--edit"
            type="button"
            aria-label="Edit product"
            onClick={() => setIsEditing(true)}
          >
            ✎
          </button>
          <button
            className="action-btn action-btn--delete"
            type="button"
            aria-label="Delete product"
            onClick={() => setShowConfirm(true)}
          >
            ✕
          </button>
        </div>
      </div>

      <h3 className="product-card__name">{product.name}</h3>
      {product.description && (
        <p className="product-card__description">{product.description}</p>
      )}

      <div className="product-card__meta">
        <span className="product-card__price">${Number(product.price).toFixed(2)}</span>
      </div>

      {showConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-box">
            <p className="confirm-box__text">Delete <strong>{product.name}</strong>?</p>
            <div className="confirm-box__actions">
              <button className="btn btn--ghost btn--sm" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
              <button
                className="btn btn--danger btn--sm"
                onClick={() => handleDelete(product.id, product.name)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export default ProductCard;