// school-fee-frontend/src/api/client.js

import axios from 'axios';

// CRITICAL STEP: Define the base URL for your Spring Boot API
// This IP must be the exact IP of your laptop's Mobile Hotspot (192.168.137.1)
// and the port (8080) that your Spring Boot application is using.
// school-fee-frontend/src/api/client.js
// const BASE_URL = 'http://192.168.137.1:8082/api'; // <--- MUST BE 8082

// Change this to use localhost for browser testing
const BASE_URL = 'http://localhost:8082/api';

// school-fee-frontend/src/api/client.js
// const BASE_URL = 'http://10.106.0.12:8082/api';

const client = axios.create({
    baseURL: BASE_URL,
    // Add headers if needed, but for simple GET/POST, the default is fine
    headers: {
        'Content-Type': 'application/json',
    },
    // Optional: Set a timeout to prevent infinite loading if the server is down
    timeout: 10000, // 10 seconds
});

export default client;