// import {cartSlice}
// import {cartSlice} from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: []
    },
    reducers :{
        //mutating the state here
        // mutating state (RTK uses Immer internally)
        addItem: (state,action) => {
            state.items.push(action.payload);
        },
        removeItem:(state,action) => {
            state.items.pop()
        },
        clearItem : (state) => {
            state.items.length = 0 ;
        }
    }
});

export const {addItem,removeItem,clearItem} = cartSlice.actions;
export default cartSlice.reducer;
