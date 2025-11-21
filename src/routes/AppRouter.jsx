// src/routes/AppRouter.jsx
import React from 'react'; // <<<<<< Bu qatorni qo'shing
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import CarsPage from '../pages/CarsPage';
import CarCreate from '../pages/CarCreate';
import CarEdit from '../pages/CarEdit';
import Layout from '../components/Layout';

const NotFound = () => (
  <Layout>
    <div className="text-center py-20">
      <h1 className="text-6xl font-extrabold text-gray-800">404</h1>
      <p className="text-xl text-gray-600 mt-4">Kechirasiz, sahifa topilmadi.</p>
    </div>
  </Layout>
);

const AppRouter = () => {
  return (
// ... qolgan kod
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cars" element={<CarsPage />} />
        <Route path="cars/create" element={<CarCreate />} />
        <Route path="cars/:id/edit" element={<CarEdit />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;