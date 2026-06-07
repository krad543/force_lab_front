const API_CONFIG = {
    baseURL: import.meta.env.VITE_API_URL || 'https://forcelabbackend-production.up.railway.app',
    endpoints: {
        auth: '/api/auth',
        trainings: '/api/trainings'
    }
};

export default API_CONFIG;