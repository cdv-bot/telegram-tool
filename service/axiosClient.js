import axios from 'axios';

let accessToken = null;

async function getNewToken() {
  const { data } = await axios.get('https://vapi.vnappmob.com/api/request_api_key?scope=gold');
  const newToken = data.results;
  return `Bearer ${newToken}`;
}

const apiClient = axios.create({
  baseURL: 'https://vapi.vnappmob.com',
});

apiClient.interceptors.request.use(async config => {
  if (!accessToken) {
    accessToken = await getNewToken();
  }
  config.headers.Authorization = accessToken;
  return config;
});

apiClient.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        accessToken = await getNewToken();
        originalRequest.headers.Authorization = accessToken;
        return apiClient(originalRequest);
      } catch (tokenErr) {
        return Promise.reject(tokenErr);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
