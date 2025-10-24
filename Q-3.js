
const dispatch = (action) => console.log('Dispatched:', action);

const fetchUser = async () => {
  dispatch({ type: 'USER_LOADING' });
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
  const data = await response.json();
  dispatch({ type: 'USER_SUCCESS', payload: data });
};

fetchUser();
