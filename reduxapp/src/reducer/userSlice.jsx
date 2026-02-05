import { createSlice } from '@reduxjs/toolkit'
const initialState = {
    items: [
        {
            id: "u1",
            name: "Alice",
            email: "alice@gmail.com",
        },
        {
            id: "u2",
            name: "Bob",
            email: "bob@gmail.com",
        },
    ],
};

export const userSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
     adduser:()=>{}
    },
}
)
export default userSlice.reducer;
export const {}=userSlice.actions