"use strict";
const axios = require('axios');
const https = require("https");

const username = process.env.ADMIN_USERNAME;
const passwordHash = process.env.ADMIN_PASSWORD_HASH; 

const apiClient = axios.create({
  baseURL: "https://host.docker.internal:3000",
  timeout: 5000,
  httpsAgent: new https.Agent({ rejectUnauthorized: false }),
  headers: {
    'Content-Type': 'application/json',
    'x-admin-username': username,
    'x-admin-hash': passwordHash
  },
});

// log outgoing requests
apiClient.interceptors.request.use(config => {
  console.log(`[apiClient] ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
  return config;
}, err => Promise.reject(err));

// log errors
apiClient.interceptors.response.use(resp => resp, err => {
  if (err.response) {
    console.error('[apiClient] Response error:', err.response.status, err.response.data);
  } else {
    console.error('[apiClient] Network / timeout error:', err.message);
  }
  return Promise.reject(err);
});

module.exports = apiClient;
