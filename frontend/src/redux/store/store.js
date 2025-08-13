import { configureStore } from "@reduxjs/toolkit";
import products_reducer from "../slices/products_slice"
import search_reducer from "../slices/search_slice"
const store = configureStore({
    reducer: {
        products: products_reducer,
        filterd:search_reducer
    }
})


export default store