import axios from 'axios';

const api = axios.create({
  baseURL: 'https://houzing-demo-default-rtdb.firebaseio.com/'
});

export default api
