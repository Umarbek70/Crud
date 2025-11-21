import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Modal oynaning ochiq/yopiq holati
  isDeleteModalOpen: false,
  // O'chirilishi kerak bo'lgan avtomobil ID si
  carIdToDelete: null, 
};

const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    // O'chirish modalini ochish va ID ni saqlash
    openDeleteModal: (state, action) => {
      state.isDeleteModalOpen = true;
      state.carIdToDelete = action.payload; // action.payload bu avtomobil ID si
    },
    // O'chirish modalini yopish va ID ni tozalash
    closeDeleteModal: (state) => {
      state.isDeleteModalOpen = false;
      state.carIdToDelete = null;
    },
  },
});

export const { openDeleteModal, closeDeleteModal } = carsSlice.actions;

export default carsSlice.reducer;

// Selectorlar:
export const selectIsDeleteModalOpen = (state) => state.cars.isDeleteModalOpen;
export const selectCarIdToDelete = (state) => state.cars.carIdToDelete;