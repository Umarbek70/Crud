import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Avtomobil ma'lumotlarini Dummy JSON Products ma'lumotlariga moslashtirish utilitasi
const transformProductToCar = (product) => ({
  id: product.id,
  brand: product.brand || 'No Brand',
  model: product.title || 'No Model',
  year: 2024 - (product.id % 10), // Mock Year
  price: product.price,
});

export const carsApi = createApi({
  reducerPath: 'carsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  tagTypes: ['Cars'],
  endpoints: (builder) => ({
    // Barcha avtomobillarni olish (Read)
    getCars: builder.query({
      query: () => 'products?limit=10', 
      transformResponse: (response) => ({
        cars: response.products.map(transformProductToCar),
        total: response.total,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.cars.map(({ id }) => ({ type: 'Cars', id })),
              { type: 'Cars', id: 'LIST' },
            ]
          : [{ type: 'Cars', id: 'LIST' }],
    }),

    // Bitta avtomobilni olish (Read Single)
    getCar: builder.query({
      query: (id) => `products/${id}`,
      transformResponse: (response) => transformProductToCar(response),
      providesTags: (result, error, id) => [{ type: 'Cars', id }],
    }),

    // Avtomobil qo'shish (Create) - Mock operatsiya
    addCar: builder.mutation({
      query: (newCar) => ({
        url: 'products/add',
        method: 'POST',
        body: {
          title: newCar.model,
          brand: newCar.brand,
          price: newCar.price,
        },
      }),
      invalidatesTags: [{ type: 'Cars', id: 'LIST' }], // Ro'yxatni yangilash
      transformResponse: (response, meta, arg) => ({
        id: response.id || Date.now(),
        brand: arg.brand,
        model: arg.model,
        year: new Date().getFullYear(),
        price: arg.price,
      }),
    }),

    // Avtomobilni yangilash (Update) - Mock operatsiya
    updateCar: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `products/${id}`,
        method: 'PUT',
        body: {
          title: patch.model,
          brand: patch.brand,
          price: patch.price,
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Cars', id }],
    }),

    // Avtomobilni o'chirish (Delete) - Mock operatsiya
    deleteCar: builder.mutation({
      query: (id) => ({
        url: `products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [{ type: 'Cars', id }, { type: 'Cars', id: 'LIST' }],
      transformResponse: (response, meta, id) => ({
        success: response.isDeleted,
        id: id,
      }),
    }),
  }),
});

export const {
  useGetCarsQuery,
  useGetCarQuery,
  useAddCarMutation,
  useUpdateCarMutation,
  useDeleteCarMutation,
} = carsApi;