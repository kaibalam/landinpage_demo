import { configureStore } from '@reduxjs/toolkit'
import quoteReducer from './quoteSlice'
import contactReducer from './contactSlice'

export const store = configureStore({
    reducer: {
        quotes: quoteReducer,
        contact: contactReducer
    }
})

export default store
