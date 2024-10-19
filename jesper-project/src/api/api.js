import axios from 'axios';

const API_URL = 'http://ec2-18-219-185-10.us-east-2.compute.amazonaws.com';
//const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTEsInVzZXJuYW1lIjoiYmFyYmFyYSIsIm1haWwiOiJiYXJiYXJhQGdtYWlsLmNvbSIsImlhdCI6MTcyOTE3NTM1NiwiZXhwIjoxNzI5MjExMzU2fQ.EPbvudw9lAsQMN54PGZzHU14AlPJ_CaeWha56V9uG6U'

export const postNewChecklist = (authToken, prompt) => {
  return axios.post(`${API_URL}/add-checklist-job`, 
    { 'text': prompt },
    {
      headers: {
        'Authorization': `Bearer ${authToken}`,
      }
    }
  );
};

export const getChecklists = (authToken) => {
  return axios.get(`${API_URL}/checklist`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
};

export const getChecklistbyId = (authToken, checklistId) => {
  return axios.get(`${API_URL}/checklist/${checklistId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getStepbyChecklistId = (authToken, checklistId) => {
  return axios.get(`${API_URL}/checklist/${checklistId}/steps`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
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

export const updateChecklistChanges = (authToken, checklistId, steps) => {
  return axios.patch(`${API_URL}/checklist/${checklistId}/steps/batch/update`, 
    { 'steps': steps },
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}