// src/features/cars/components/CarList.jsx

import React, { useState } from 'react';
import CarCard from './CarCard';        // Har bir avtomobil kartasi
import ConfirmModal from './ConfirmModal'; // O'chirishni tasdiqlash uchun modal

const CarList = ({ cars, onDelete }) => {
  // Lokal UI holatini boshqarish
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [carToDelete, setCarToDelete] = useState(null); // O'chiriladigan mashinaning ID si

  /**
   * Avtomobilni o'chirish tugmasi bosilganda modalni ochadi.
   * @param {number} id - O'chirilishi kerak bo'lgan avtomobil ID si
   */
  const handleDeleteClick = (id) => {
    setCarToDelete(id);
    setIsModalOpen(true);
  };

  /**
   * O'chirishni tasdiqlash modalida "Ha" tugmasi bosilganda bajariladi.
   */
  const handleConfirmDelete = () => {
    if (carToDelete !== null) {
      onDelete(carToDelete); // Ota komponent orqali (masalan, RTK Query mutation) o'chirishni boshlaydi
      setIsModalOpen(false);
      setCarToDelete(null);
    }
  };

  // Agar ro'yxat bo'sh bo'lsa
  if (!cars || cars.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-lg shadow-lg">
        <p className="text-xl text-gray-500">Hozircha avtomobillar mavjud emas. Yangisini qo'shing!</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          // Har bir 'car' ob'ekti mavjudligini tekshiramiz (undefined/null xatolarining oldini olish uchun)
          car ? (
            <CarCard 
              key={car.id} 
              car={car} 
              onDeleteClick={handleDeleteClick} 
            />
          ) : null
        ))}
      </div>
      
      {/* Tasdiqlash modal oynasi */}
      <ConfirmModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};

export default CarList;