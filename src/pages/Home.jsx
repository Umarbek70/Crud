import React from "react";

const Home = () => {
  return (
    <div className="text-center py-20 bg-white shadow-xl rounded-xl">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
        🚗 Avtomobillar Boshqaruvi
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Bu loyiha React, RTK Query va Tailwind CSS yordamida yaratilgan oddiy CRUD dasturidir.
      </p>
      <div className="flex justify-center space-x-4">
        <a href="/cars" className="btn-primary">
          Ro'yxatni Ko'rish
        </a>
        <a href="https://dummyjson.com/" target="_blank" rel="noopener noreferrer" className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-[1.02]">
          Dummy JSON API
        </a>
      </div>
    </div>
  );
};

export default Home;