// src/pages/CarCreate.jsx

import React from 'react'; // <<<< JSX uchun kerak
import { useNavigate } from 'react-router-dom';
import { useAddCarMutation } from '../features/cars/carsApi';

// === Import yo'li tuzatildi (../features/cars/components/CarForm) ===
import CarForm from "../features/components/CarForm";
// ==============================================================

const CarCreate = () => {
  const navigate = useNavigate();
  const [addCar, { isLoading, error }] = useAddCarMutation();

  const handleAddCar = async (formData) => {
    try {
      // Yangi mashinani qo'shish uchun RTK mutation'ini chaqirish
      await addCar(formData).unwrap();
      alert("Avtomobil muvaffaqiyatli qo'shildi (Mock)!");
      navigate('/cars'); // Ro'yxat sahifasiga yo'naltirish
    } catch (err) {
      alert("Avtomobil qo'shishda xatolik yuz berdi. (Mock API)");
      console.error('Failed to save the car: ', err);
    }
  };

  return (
    <div className="py-6">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-4">Yangi Avtomobil Qo'shish</h1>
      
      {/* Xatolikni ko'rsatish */}
      {error && (
        <div className="p-4 mb-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          Xatolik: {error.message || error.toString()}
        </div>
      )}

      <CarForm 
        onSubmit={handleAddCar} 
        isSubmitting={isLoading} 
      />
    </div>
  );
};

export default CarCreate;