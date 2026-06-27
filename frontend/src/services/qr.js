import api from './api';

export const qrService = {
  generateQR: async (qrData) => {
    const response = await api.post('/qr/generate', qrData);
    return response.data;
  },
  
  getHistory: async () => {
    const response = await api.get('/qr/history');
    return response.data;
  },
  
  deleteQR: async (id) => {
    const response = await api.delete(`/qr/${id}`);
    return response.data;
  }
};
