import axios from 'axios';

// In development, the proxy in package.json forwards to http://localhost:8001
// In production, set REACT_APP_API_URL to the deployed API base URL
const API_BASE = process.env.REACT_APP_API_URL || '';

export async function predictSingle(patientData) {
  const response = await axios.post(`${API_BASE}/predict`, patientData, {
    headers: { 'Content-Type': 'application/json' },
  });
  return response.data;
}

export async function checkHealth() {
  const response = await axios.get(`${API_BASE}/health`);
  return response.data;
}
