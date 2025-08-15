// src/features/counterSlice.js

import { createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
  name: 'authSlice',
  initialState: {
    value: {companyIddb:1,token:"hello"},
  },
  reducers: {
    setAuthData: (state,passData) => {
        // debugger
      state.value = {...state.value,...passData.payload}
    },
   
  },
});

export const { setAuthData } = authSlice.actions;

export const selectAuth = (state) => state.authSlice.value;

export default authSlice.reducer;
