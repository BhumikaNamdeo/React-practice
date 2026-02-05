import { createSlice } from '@reduxjs/toolkit'
const initialState = {
    items: [
        {
            id: "p1",
            name: "Red Scarf",
            price: 9.99,
            quantity: 5,
            totalPrice: 49.95,
        },
        {
            id: "p2",
            name: "Blue T-Shirt",
            price: 29.99,
            quantity: 1,
            totalPrice: 29.99,
        },
        {
            id: "p3",
            name: "Green Trousers",
            price: 59.99,
            quantity: 2,
            totalPrice: 119.98,
        },
        {
            id: "p4",
            name: "Yellow Scarf",
            price: 19.99,
            quantity: 3,
            totalPrice: 59.97,
        },
        {
            id: "p5",
            name: "Black T-Shirt",
            price: 39.99,
            quantity: 4,
            totalPrice: 159.96,
        },
        {
            id: "p6",
            name: "White Trousers",
            price: 69.99,
            quantity: 5,
            totalPrice: 349.95,
        },
    ],
};
export const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {

    },
}
)
export default productSlice.reducer