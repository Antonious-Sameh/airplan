import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api'
});

// الرحلات
export const fetchFlights = () => API.get('/flights/all');
export const addFlight = (flightData) => API.post('/flights/add', flightData);

// الحجوزات
export const createBooking = (bookingData) => API.post('/bookings/create', bookingData);
export const fetchBookings = () => API.get('/bookings/all');