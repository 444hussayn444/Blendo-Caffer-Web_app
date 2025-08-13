import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    filterd: "", // default -> empty string
}

// slice to handle the search's state

const search_slice = createSlice({
    name: "filterd",
    initialState,
    reducers: {
        // get the search's text
        filterd_reducer: (state, action) => {
            state.filterd = action.payload
        }
    }
})


export default search_slice.reducer
export const { filterd_reducer } = search_slice.actions;
