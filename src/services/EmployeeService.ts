import axios from 'axios';

const API_URL = 'http://localhost:8081/api/employees';

export const getEmployees = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addEmployee = async (employee: {
  firstName: string;
  lastName: string;
  email: string;
}) => {
  const response = await axios.post(API_URL, employee);
  return response.data;
};

export const getEmployeeById = async (id: string) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const updateEmployee = async (
  id: string,
  employee: {
    firstName: string;
    lastName: string;
    email: string;
  }
) => {
  const response = await axios.put(`${API_URL}/${id}`, employee);
  return response.data;
};

export const deleteEmployee = async (id: string) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};