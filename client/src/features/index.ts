import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  // Define your initial state here
};

const featureSlice = createSlice({
  name: 'feature',
  initialState,
  reducers: {
    // Define your reducers here
    exampleAction: (state, action: PayloadAction<any>) => {
      // Handle the action
    },
  },
});

export const { exampleAction } = featureSlice.actions;
export default featureSlice.reducer;