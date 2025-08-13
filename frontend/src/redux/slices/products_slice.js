import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loading: false,
    error: null,
    products: []
}

// products states 
//      1- loading/fetching
//      2- preview phase
//      3- error exist
    

const products_slice = createSlice({
    name: "products",
    initialState,
    reducers: {
        get_products_start: (state, action) => {
            state.loading = true
            state.error = null
        },
        get_products_success: (state, action) => {
            state.loading = false
            state.error = null
            state.products = action.payload
        },
        get_products_failure: (state, action) => {
            state.loading = false
            state.error = action.payload
        },
    }
})



export const { get_products_failure, get_products_start, get_products_success } = products_slice.actions
export default products_slice.reducer