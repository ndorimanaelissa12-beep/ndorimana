import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// --- AUTH INTERCEPTOR ---
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- AUTH API ---
export const loginUser = (credentials) => apiClient.post('/auth/login', credentials);
export const registerUser = (userData) => apiClient.post('/auth/register', userData);

// --- CUSTOMERS API ---
export const getCustomers = () => apiClient.get('/customers');
export const getCustomerById = (id) => apiClient.get(`/customers/${id}`);
export const createCustomer = (data) => apiClient.post('/customers', data);
export const updateCustomer = (id, data) => apiClient.put(`/customers/${id}`, data);
export const deleteCustomer = (id) => apiClient.delete(`/customers/${id}`);

// --- VEHICLES API ---
export const getVehicles = () => apiClient.get('/vehicles');
export const getVehicleById = (id) => apiClient.get(`/vehicles/${id}`);
export const createVehicle = (data) => apiClient.post('/vehicles', data);
export const updateVehicle = (id, data) => apiClient.put(`/vehicles/${id}`, data);
export const deleteVehicle = (id) => apiClient.delete(`/vehicles/${id}`);

// --- MECHANICS API ---
export const getMechanics = () => apiClient.get('/mechanics');
export const getMechanicById = (id) => apiClient.get(`/mechanics/${id}`);
export const createMechanic = (data) => apiClient.post('/mechanics', data);
export const updateMechanic = (id, data) => apiClient.put(`/mechanics/${id}`, data);
export const deleteMechanic = (id) => apiClient.delete(`/mechanics/${id}`);

// --- SERVICE ORDERS API ---
export const getServiceOrders = () => apiClient.get('/service-orders');
export const getServiceOrderById = (id) => apiClient.get(`/service-orders/${id}`);
export const createServiceOrder = (data) => apiClient.post('/service-orders', data);
export const updateServiceOrder = (id, data) => apiClient.put(`/service-orders/${id}`, data);
export const deleteServiceOrder = (id) => apiClient.delete(`/service-orders/${id}`);

// --- PAYMENTS API (MISSING - NOW ADDED!) ---
export const getPayments = () => apiClient.get('/payments');
export const getPaymentById = (id) => apiClient.get(`/payments/${id}`);
export const createPayment = (data) => apiClient.post('/payments', data);
export const updatePayment = (id, data) => apiClient.put(`/payments/${id}`, data);
export const deletePayment = (id) => apiClient.delete(`/payments/${id}`);

export default apiClient;

