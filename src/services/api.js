import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api/';

export const fetchData = async (endpoint = '') => {
  try {
    const response = await axios.get(`${API_BASE_URL}${endpoint}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Example usage:
// fetchData('donors').then(data => console.log(data));