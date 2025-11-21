import React from "react";
const Loader = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
      <p className="ml-4 text-lg text-gray-600">Yuklanmoqda...</p>
    </div>
  );
};

export default Loader;