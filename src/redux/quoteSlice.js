import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    quotes: [
        {
            id: 1,
            text: "La única forma de hacer un gran trabajo es amar lo que haces.",
            author: "Steve Jobs"
        },
        {
            id: 2,
            text: "El futuro pertenece a aquellos que creen en la belleza de sus sueños.",
            author: "Eleanor Roosevelt"
        },
        {
            id: 3,
            text: "La vida es lo que sucede mientras estás ocupado haciendo otros planes.",
            author: "John Lennon"
        },
        {
            id: 4,
            text: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
            author: "Robert Collier"
        },
        {
            id: 5,
            text: "Cree en ti mismo. Tienes que creer en ti mismo cuando nadie más lo hace.",
            author: "Venus Williams"
        }
    ],
    currentQuoteIndex: 0,
    loading: false,
    error: null
}

const quoteSlice = createSlice({
    name: 'quotes',
    initialState,
    reducers: {
        setNextQuote: (state) => {
            state.currentQuoteIndex = (state.currentQuoteIndex + 1) % state.quotes.length
        },
        setPreviousQuote: (state) => {
            state.currentQuoteIndex = (state.currentQuoteIndex - 1 + state.quotes.length) % state.quotes.length
        },
        setRandomQuote: (state) => {
            state.currentQuoteIndex = Math.floor(Math.random() * state.quotes.length)
        },
        setQuotes: (state, action) => {
            state.quotes = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }
    }
})

export const {
    setNextQuote,
    setPreviousQuote,
    setRandomQuote,
    setQuotes,
    setLoading,
    setError
} = quoteSlice.actions

export default quoteSlice.reducer
