import React, { useState, useEffect } from 'react';
import './StockForm.css';

function StockForm({ stock, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    symbol: '',
    companyName: '',
    price: '',
    quantity: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (stock) {
      setFormData({
        symbol: stock.symbol || '',
        companyName: stock.companyName || '',
        price: stock.price || '',
        quantity: stock.quantity || '',
      });
    } else {
      setFormData({
        symbol: '',
        companyName: '',
        price: '',
        quantity: '',
      });
    }
    setErrors({});
  }, [stock]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.symbol.trim()) {
      newErrors.symbol = 'Symbol is required';
    } else if (formData.symbol.length > 10) {
      newErrors.symbol = 'Symbol must be 10 characters or less';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (!formData.quantity || formData.quantity <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        symbol: formData.symbol.trim().toUpperCase(),
        companyName: formData.companyName.trim(),
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
      });
      if (!stock) {
        // Reset form if creating new stock
        setFormData({
          symbol: '',
          companyName: '',
          price: '',
          quantity: '',
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="stock-form">
      <div className="form-group">
        <label htmlFor="symbol">Symbol *</label>
        <input
          type="text"
          id="symbol"
          name="symbol"
          value={formData.symbol}
          onChange={handleChange}
          className={errors.symbol ? 'error' : ''}
          placeholder="e.g., AAPL"
          maxLength="10"
        />
        {errors.symbol && <span className="error-message">{errors.symbol}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="companyName">Company Name *</label>
        <input
          type="text"
          id="companyName"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          className={errors.companyName ? 'error' : ''}
          placeholder="e.g., Apple Inc."
        />
        {errors.companyName && (
          <span className="error-message">{errors.companyName}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="price">Price *</label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className={errors.price ? 'error' : ''}
          placeholder="0.00"
          step="0.01"
          min="0"
        />
        {errors.price && <span className="error-message">{errors.price}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Quantity *</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          className={errors.quantity ? 'error' : ''}
          placeholder="0"
          min="1"
        />
        {errors.quantity && (
          <span className="error-message">{errors.quantity}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          {stock ? 'Update Stock' : 'Add Stock'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-cancel">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StockForm;

