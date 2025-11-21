// src/routes/AppRouter.jsx

import React from 'react'; 
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout'; // Layout endi yuqoriga chiqdi

// Sahifalar importi
import Home from '../pages/Home';
import CarsPage from '../pages/CarsPage';
import CarCreate from '../pages/CarCreate';
import CarEdit from '../pages/CarEdit';

// 404 sahifasi uchun alohida komponent
const NotFound = () => (
  // Layout ni to'g'ridan-to'g'ri shu yerda ishlatish o'rniga, uni Route orqali ishlatish yaxshiroq, 
  // lekin sizning yechimingizni saqlab qoldim.
  <Layout>
    <div className="text-center py-20">
      <h1 className="text-6xl font-extrabold text-gray-800">404</h1>
      <p className="text-xl text-gray-600 mt-4">Kechirasiz, sahifa topilmadi.</p>
    </div>
  </Layout>
);

const AppRouter = () => {
  return (
    <Routes>
      {/* Asosiy Layoutni o'rab oluvchi Route */}
      <Route path="/" element={<Layout />}>
        {/* Bosh sahifa (Path /) */}
        <Route index element={<Home />} />
        
        {/* Avtomobillar sahifalari */}
        <Route path="cars" element={<CarsPage />} />
        <Route path="cars/create" element={<CarCreate />} />
        <Route path="cars/:id/edit" element={<CarEdit />} />
        
        {/* Topilmagan sahifa (Boshqa barcha yo'llar) */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;