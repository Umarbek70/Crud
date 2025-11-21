import React from 'react'; // React importini qo'shish (agar yana ReferenceError yuzaga kelsa)
import { useNavigate, useParams } from 'react-router-dom';
import { useGetCarQuery, useUpdateCarMutation } from '../features/cars/carsApi';

// === Import yo'li tuzatildi (cars/components/CarForm.jsx) ===
import CarForm from "../features/components/CarForm.jsx"; 
// ==============================================================

import Loader from '../components/Loader';

const CarEdit = () => {
  const { id } = useParams();
  // ID ni faqat mavjud bo'lsa intga o'tkazish
  const carId = id ? parseInt(id, 10) : undefined; 
  const navigate = useNavigate();


  // Avtomobilni yuklash
  const { data: car, isLoading: isCarLoading, error: carError } = useGetCarQuery(carId, {
    skip: !carId,
  });

  // Yangilash mutation'i
  const [updateCar, { isLoading: isUpdating, error: updateError }] = useUpdateCarMutation();

  const handleUpdateCar = async (formData) => {
    if (!carId) return;

    try {
      // Yangilashni chaqirish
      await updateCar({ id: carId, ...formData }).unwrap();
      alert("Avtomobil muvaffaqiyatli yangilandi (Mock)!");
      navigate('/cars');
    } catch (err) {
      alert("Avtomobilni yangilashda xatolik yuz berdi. (Mock API)");
      console.error('Failed to update the car: ', err);
    }
  };

  // --- Render shartlari ---

  if (!carId) {
    return (
      <div className="p-4 bg-red-100 rounded-lg text-red-700">
        Xatolik: Avtomobil ID kiritilmagan.
      </div>
    );
  }

  if (isCarLoading) return <Loader />;

  if (carError) {
    return (
      <div className="p-4 bg-red-100 rounded-lg text-red-700">
        Avtomobil ma'lumotlarini yuklashda xatolik yuz berdi.
      </div>
    );
  }

  if (!car) {
    return (
      <div className="p-4 bg-yellow-100 rounded-lg text-yellow-700">
        Avtomobil topilmadi.
      </div>
    );
  }

  // --- Asosiy render ---
  return (
    <div className="py-6">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-4">
        "{car.brand} {car.model}" ni tahrirlash
      </h1>
      
      {updateError && (
        <div className="p-4 mb-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          Yangilashda xatolik: {updateError.message || updateError.toString()}
        </div>
      )}

      <CarForm 
        initialData={car} 
        onSubmit={handleUpdateCar} 
        isSubmitting={isUpdating} 
      />
    </div>
  );
};

export default CarEdit;