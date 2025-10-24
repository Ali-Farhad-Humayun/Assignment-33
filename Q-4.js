import { configureStore, createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { name: 'Guest', isLoggedIn: false },
  reducers: {
    login(state) {
      state.isLoggedIn = true;
    },
  },
});

const store = configureStore({ reducer: userSlice.reducer });

store.dispatch(userSlice.actions.login());

console.log(store.getState());

