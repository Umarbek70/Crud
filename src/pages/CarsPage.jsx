import { Link } from 'react-router-dom';
import React from 'react';
import { useGetCarsQuery, useDeleteCarMutation } from '../features/cars/carsApi';
import CarList from "../features/components/CarList";
import Loader from '../components/Loader';

const CarsPage = () => {
  const { data, error, isLoading } = useGetCarsQuery();
  const [deleteCar, { isLoading: isDeleting }] = useDeleteCarMutation();

  const handleDelete = async (id) => {
    try {
      await deleteCar(id).unwrap();
      alert(`Avtomobil (ID: ${id}) o'chirildi!`);
    } catch (err) {
      alert("O'chirishda xatolik yuz berdi. (Mock API)");
      console.error("Failed to delete the car: ", err);
    }
  };

  return (
    <div className="py-6">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-4xl font-extrabold text-gray-900">Avtomobillar Ro'yxati</h1>
        <Link to="/cars/create" className="btn-primary flex items-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          <span>Yangi Avtomobil Qo'shish</span>
        </Link>
      </div>

      {isLoading || isDeleting ? (
        <Loader />
      ) : error ? (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          <p>Ma'lumotlarni yuklashda xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring.</p>
        </div>
      ) : data ? (
        <CarList cars={data.cars} onDelete={handleDelete} />
      ) : (
        <p className="text-center text-gray-500">Avtomobillar topilmadi.</p>
      )}
    </div>
  );
};

export default CarsPage;