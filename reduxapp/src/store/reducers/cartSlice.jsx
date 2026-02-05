import { createSlice } from "@reduxjs/toolkit";

const initialState={
    items:[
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

    ]
}

const cartSlice= createSlice({
    name:'cart',
    initialState,
    reducers:{
      addcart:(state,action)=>{
        state.items.push(action.payload);
    },
    }
})

export default cartSlice.reducer;
export const {addcart} = cartSlice.actions;