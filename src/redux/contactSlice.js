import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    submitted: false,
    data: null,
    loading: false,
    error: null
}

const contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {
        setSubmitted: (state, action) => {
            state.submitted = action.payload
        },
        setContactData: (state, action) => {
            state.data = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        },
        resetContact: (state) => {
            state.submitted = false
            state.data = null
            state.loading = false
            state.error = null
        }
    }
})

export const {
    setSubmitted,
    setContactData,
    setLoading,
    setError,
    resetContact
} = contactSlice.actions

export default contactSlice.reducer
