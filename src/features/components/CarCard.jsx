import React from 'react'; // <<<< JSX uchun muhim
import { Link } from 'react-router-dom';

const CarCard = ({ car, onDeleteClick }) => {
  // === MUHIM TUZATISH: car ob'ekti mavjudligini tekshirish ===
  if (!car) {
    // Agar 'car' ob'ekti undefined yoki null bo'lsa, hech narsani render qilmaymiz.
    // Bu 'brand' ni o'qishga urinishdan oldin xatoni oldini oladi.
    return null; 
  }
  // ==========================================================

  return (
    <div className="bg-white shadow-xl rounded-xl p-6 transition duration-300 ease-in-out hover:shadow-2xl border-t-4 border-indigo-500 transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold text-gray-900 truncate">{car.brand}</h3>
        <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">{car.year}</span>
      </div>
      
      <p className="text-gray-700 mb-2">
        <span className="font-semibold">Model:</span> {car.model}
      </p>
      
      <p className="text-lg font-extrabold text-green-600 mb-4">
        ${car.price ? car.price.toLocaleString() : 'N/A'}
      </p>

      <div className="mt-4 flex space-x-3">
        {/* car.id mavjudligini ham tekshiramiz */}
        {car.id && (
            <Link 
              to={`/cars/${car.id}/edit`} 
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-center font-semibold py-2 px-4 rounded-lg transition duration-150"
            >
              Tahrirlash
            </Link>
        )}
        
        <button 
          onClick={() => onDeleteClick(car.id)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-150"
        >
          O'chirish
        </button>
      </div>
    </div>
  );
};

export default CarCard;