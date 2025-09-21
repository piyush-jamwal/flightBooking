import {createSlice} from '@reduxjs/toolkit';
import {callBegan} from '../actions/actions';

export const apiResponse = createSlice({
  name: 'apiData',
  initialState: {loading: false, error: false, response: [], errorMessage: {}},
  reducers: {
    success: (state, action) => {
      state.response = action.payload;
      state.loading = false;
    },
    fail: (state, action) => {
      state.response = [];
      state.loading = false;
      state.error = true;
      state.errorMessage = action.payload;
    },
    reset: (state, action) => {
      state.response = [];
      state.loading = false;
      state.error = false;
      state.errorMessage = {};
    },
    loading: (state, action) => {
      state.loading = true;
    },
  },
});
const {success, fail, loading, reset} = apiResponse.actions;
export default apiResponse.reducer;

// create action creator
export const getProductList = () => {
  return callBegan({
    url: 'https://dummyjson.com/products',
    method: 'GET',
    onStart: loading.type,
    onSuccess: success.type,
    onFailed: fail.type,
  });
};
