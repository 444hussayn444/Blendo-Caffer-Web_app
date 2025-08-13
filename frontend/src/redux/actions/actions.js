import { get_products_failure, get_products_success, get_products_start } from "../slices/products_slice";


// returing the products with dispatch method to get it with the selector
// /4|4\Redux-Toolkit/4|4\

export async function get_products(dispatch) {
    const API = "https://api.sampleapis.com/coffee/hot"
    try {
        dispatch(get_products_start())
        const response = await fetch(API, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
        if (!response.ok) {
            const error = await response.json();
            console.log(error)
            dispatch(get_products_failure(error));
        } else {
            const data = await response.json();
            dispatch(get_products_success(data));
        }

    } catch (error) {
        console.log(error)
        dispatch(get_products_failure(error));

    }
}