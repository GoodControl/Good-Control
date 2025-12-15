// school-fee-frontend/src/api/fees.js
import apiClient from './client';

// Get Invoice details (GET /api/invoice/{studentId})
const getInvoice = (studentId) => 
    apiClient.get(`/invoice/${studentId}`);

// Process Payment (POST /api/pay)
const processPayment = (paymentData) => 
    apiClient.post('/pay', paymentData);

export default {
    getInvoice,
    processPayment,
};