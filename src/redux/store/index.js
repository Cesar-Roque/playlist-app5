import { configureStore } from "@reduxjs/toolkit";
import libraryReducer from '../libraryReducer';

const store = configureStore({
  reducer: {
    songs: libraryReducer,
  },
});

export default store;
