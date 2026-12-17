



import { createSlice } from '@reduxjs/toolkit'

const connectionslice = createSlice({


    name:'connections',
    initialState:[],
    reducers:{
        addconnections: (_state, action) => action.payload,
        removeconnections: () => [],
    }




})
export const {addconnections, removeconnections}=connectionslice.actions;
export default connectionslice.reducer;