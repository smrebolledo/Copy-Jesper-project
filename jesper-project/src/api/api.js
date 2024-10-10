import axios from 'axios';

const API_URL = 'http://ec2-18-219-185-10.us-east-2.compute.amazonaws.com/server-api';
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTEsInVzZXJuYW1lIjoiYmFyYmFyYSIsIm1haWwiOiJiYXJiYXJhQGdtYWlsLmNvbSIsImlhdCI6MTcyODUwODkxOCwiZXhwIjoxNzI4NTQ0OTE4fQ.4LmLylg63c6w72LLJu04FMqfYZbQaLGYOPkM40Uqhgg'

export const postNewChecklist = (prompt) => {
  return axios.post(
    `http://ec2-18-219-185-10.us-east-2.compute.amazonaws.com/workers-api/add-checklist-job`, 
    { 'text': prompt },
    {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }
  );
};

export const getChecklists = () => {
  return axios.get(`${API_URL}/checklist`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
};

export const getChecklistbyId = (checklistId) => {
  return axios.get(`${API_URL}/checklist/${checklistId}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
}

export const getStepbyChecklistId = (checklistId) => {
  return axios.get(`${API_URL}/checklist/${checklistId}/steps`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
}

export const postLogin = (username, password, mail) => {
  return axios.post(`${API_URL}/auth/login`, {
      "userName": username,
      "password": password,
      "mail": mail
  });
};

export const postRegister = (username, password, mail) => {
  return axios.post(`${API_URL}/auth/register`, {
      "userName": username,
      "password": password,
      "mail": mail
  });
};

export const updateChecklistChanges = (checklistId, steps) => {
  return axios.patch(`${API_URL}/checklist/${checklistId}/steps/batch/update`, 
    { 'steps': steps },
    {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
}