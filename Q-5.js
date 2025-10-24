import { configureStore, createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { name: 'Guest', isLoggedIn: false },
  reducers: {
    LOGIN(state) {
      state.isLoggedIn = true;
    },
  },
});

const store = configureStore({
  reducer: userSlice.reducer,
});

store.dispatch(userSlice.actions.LOGIN());


console.log(store.getState());
