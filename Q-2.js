
import { createStore } from 'redux';


const initialState = { name: 'Guest', isLoggedIn: false };


function userReducer(state = initialState, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isLoggedIn: true };
    default:
      return state;
  }
}


const store = createStore(userReducer);

const loginAction = { type: 'LOGIN' };

console.log('Initial State:', store.getState());

store.dispatch(loginAction);


console.log('Updated State:', store.getState());
