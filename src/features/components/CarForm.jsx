import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CarForm = ({ initialData, onSubmit, isSubmitting }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    brand: initialData?.brand || '',
    model: initialData?.model || '',
    year: initialData?.year || new Date().getFullYear(),
    price: initialData?.price || 0,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        brand: initialData.brand || '',
        model: initialData.model || '',
        year: initialData.year || new Date().getFullYear(),
        price: initialData.price || 0,
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.brand.trim()) newErrors.brand = "Brand kiritilishi shart.";
    if (!formData.model.trim()) newErrors.model = "Model kiritilishi shart.";
    
    // Yilni tekshirish
    const year = Number(formData.year);
    if (!year || year < 1900 || year > new Date().getFullYear() + 1) newErrors.year = "Yil to'g'ri kiritilishi shart.";
    
    // Narxni tekshirish
    const price = Number(formData.price);
    if (!price || price <= 0) newErrors.price = "Narx 0 dan katta bo'lishi shart.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // API call uchun faqat kerakli ma'lumotlarni yuboramiz
      onSubmit({
        brand: formData.brand,
        model: formData.model,
        year: formData.year,
        price: formData.price,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-2xl space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Brand */}
        <div>
          <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
          <input
            type="text"
            id="brand"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            className="input-field"
            placeholder="BMW, Mercedes-Benz, Toyota..."
            disabled={isSubmitting}
          />
          {errors.brand && <p className="mt-1 text-sm text-red-600">{errors.brand}</p>}
        </div>

        {/* Model */}
        <div>
          <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">Model</label>
          <input
            type="text"
            id="model"
            name="model"
            value={formData.model}
            onChange={handleChange}
            className="input-field"
            placeholder="X5, C-Class, Camry..."
            disabled={isSubmitting}
          />
          {errors.model && <p className="mt-1 text-sm text-red-600">{errors.model}</p>}
        </div>

        {/* Year */}
        <div>
          <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">Ishlab Chiqarilgan Yil</label>
          <input
            type="number"
            id="year"
            name="year"
            value={formData.year || ''}
            onChange={handleChange}
            className="input-field"
            min="1900"
            max={new Date().getFullYear() + 1}
            disabled={isSubmitting}
          />
          {errors.year && <p className="mt-1 text-sm text-red-600">{errors.year}</p>}
        </div>

        {/* Price */}
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Narx ($)</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price || ''}
            onChange={handleChange}
            className="input-field"
            min="1"
            disabled={isSubmitting}
          />
          {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition duration-150"
          disabled={isSubmitting}
        >
          Bekor Qilish
        </button>
        <button
          type="submit"
          className="btn-primary flex items-center justify-center px-8"
          disabled={isSubmitting}
        >
          {isSubmitting && (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          )}
          {initialData ? 'Yangilash' : "Qo'shish"}
        </button>
      </div>
    </form>
  );
};

export default CarForm;