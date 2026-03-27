import { configureStore } from '@reduxjs/toolkit'
import userSlice from './userSlice/userSlice'
import  bookingSlice from './bookingslice'

import productSlice from './userSlice/productslice'
import commandeSlice  from './commandeSlice'
import serviceSlice  from './userSlice/serviceSlice'

export const store = configureStore({
  reducer: {
    user:userSlice,
    booking:bookingSlice,
    product:productSlice,
    commande:commandeSlice,
    service:serviceSlice
  },
})