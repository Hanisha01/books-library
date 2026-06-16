import { createSlice } from '@reduxjs/toolkit';

const readingListSlice = createSlice({
  name: 'readingList',
  initialState: JSON.parse(localStorage.getItem('readingList')) || [],
  reducers: {
    addToList: (state, action) => {
      const exists = state.find(book => book.id === action.payload.id);
      if (!exists) {
        state.push({ ...action.payload, status: 'Want to Read' });
        localStorage.setItem('readingList', JSON.stringify(state));
      }
    },
    removeFromList: (state, action) => {
      const updated = state.filter(book => book.id !== action.payload);
      localStorage.setItem('readingList', JSON.stringify(updated));
      return updated;
    },
    updateStatus: (state, action) => {
      const index = state.findIndex(book => book.id === action.payload.id);
      if (index !== -1) {
        state[index].status = action.payload.status;
        localStorage.setItem('readingList', JSON.stringify(state));
      }
    }
  }
});

export const { addToList, removeFromList, updateStatus } = readingListSlice.actions;

export default readingListSlice.reducer;
