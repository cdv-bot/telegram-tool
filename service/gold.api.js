import apiClient from './axiosClient';

export const getInfoGold = () => {
  return apiClient.get('/api/v2/gold/sjc');
};
