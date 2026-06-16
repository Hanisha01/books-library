import { configureStore } from '@reduxjs/toolkit';
import readingListReducer from '../features/readingListSlice';

export const store = configureStore({
  reducer: {
    readingList: readingListReducer,
  },
});
