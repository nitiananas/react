import {createSlice} from '@reduxjs/toolkit'


const counterSlice=createSlice({
    name:"counter",
    // this is state
    initialState:{
        count:0,
    },
    // these are the actions
    reducers:{
        increment:(state)=>{
            state.count++;
        },
        decrement:(state)=>{
            state.count--;
        },
    },
});


export const {increment,decrement}=counterSlice.actions;

export default counterSlice.reducer;