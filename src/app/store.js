import { configureStore } from '@reduxjs/toolkit';
import { carsApi } from '../features/cars/carsApi';
import carsReducer from '../features/cars/carsSlice'; // Import qilingan

export const store = configureStore({
  reducer: {
    [carsApi.reducerPath]: carsApi.reducer,
    cars: carsReducer, // Yangi reducer qo'shildi
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(carsApi.middleware),
});