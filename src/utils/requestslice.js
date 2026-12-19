import { createSlice } from '@reduxjs/toolkit'

const requestslice = createSlice({
  name: 'request',
  initialState: [],
  reducers: {
    addrequest: (_state, action) => action.payload,
  },

})
export const { addrequest } = requestslice.actions
export default requestslice.reducer