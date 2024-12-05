import axios from 'axios';

const API_URL = 'https://jesperai-api.acroventus.com';
const WORKERS_URL = 'https://jesperai-workers.acroventus.com';

export const postNewChecklist = (authToken, prompt) => {
  return axios.post(`${WORKERS_URL}/add-checklist-job-with-base`, 
    { 'checklistName': prompt },
    {
      headers: {
        'Authorization': `Bearer ${authToken}`,
      }
    }
  );
};

export const postPreviewWorkflow = (authToken, flowName, text, url) => {
  return axios.post(`${WORKERS_URL}/generate-workflow`,
    {'workflowName': flowName, 'promptedText': text, 'documentUrl': url},
    {
      headers: {
        'Authorization': `Bearer ${authToken}`,
      }
    }
  );
};

export const getPreviewWorkflow = (authToken, jobId) => {
  return axios.get(`${WORKERS_URL}/${jobId}/workflow-result`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  })
}

export const getWorkflows = (authToken) => {
  return axios.get(`${API_URL}/object-workflows`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
};

export const updateWorkflow = (authToken, workflowId, name, description) => {
  return axios.patch(`${API_URL}/workflows/${workflowId}`, 
    {
      "name": name,
      "description": description
    },
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const deleteWorkflow = (authToken, workflowId) => {
  return axios.delete(`${API_URL}/workflows/${workflowId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getWorkflowbyId = (authToken, workflowId) => {
  return axios.get(`${API_URL}/workflows/${workflowId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getWorkflowChecklists = (authToken, workflowId) => {
  return axios.get(`${API_URL}/workflows/${workflowId}/checklists`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getWorkflowChecklistbyId = (authToken, workflowId, checklistId) => {
  return axios.get(`${API_URL}/workflows/${workflowId}/checklists/${checklistId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const deleteChecklist = (authToken, workflowId, checklistId) => {
  return axios.delete(`${API_URL}/workflows/${workflowId}/checklists/${checklistId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getChecklistSections = (authToken, checklistId) => {
  return axios.get(`${API_URL}/checklists/${checklistId}/sections`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getChecklistSectionbyId = (authToken, checklistId, sectionId) => {
  return axios.get(`${API_URL}/checklists/${checklistId}/sections/${sectionId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getSectionQuestions = (authToken, sectionId) => {
  return axios.get(`${API_URL}/sections/${sectionId}/questions`, {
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

export const postChecklist = (authToken, workflowId, name, description, type) => {
  return axios.post(`${API_URL}/workflows/${workflowId}/checklists`, 
    {
      "name": name,
      "description": description,
      "type": type
    },
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  })
}

export const postLogin = (password, mail) => {
  return axios.post(`${API_URL}/auth/login`, {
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

export const updateChecklistChanges = (authToken, workflowId, checklistId, sections) => {
  return axios.put(`${API_URL}/workflows/${workflowId}/checklists/${checklistId}/replace`, 
    { 
      'sections': sections },
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getObjects = (authToken) => {
  return axios.get(`${API_URL}/objects`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
};

export const getObjectbyId = (authToken, objectId) => {
  return axios.get(`${API_URL}/objects/${objectId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const postNewObject = (authToken, object) => {
  return axios.post(`${API_URL}/objects`, 
      {
        "name": object.name || '',
        "description": object.description || '',
        "serialNumber": object.serialNumber || '',
        "code": object.code || '',
        "brand": object.brand || '',
        "model": object.model || '',
        "originCompany": object.originCompany || '',
        "type": object.type || ''
    },
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const patchObject = (authToken, objectId, object) => {
  return axios.patch(`${API_URL}/objects/${objectId}`, 
    object,
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const deleteObject = (authToken, objectId) => {
  return axios.delete(`${API_URL}/objects/${objectId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const deleteAssignment = (authToken, executionId) => {
  return axios.delete(`${API_URL}/assignment/${executionId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getObjectDocuments = (authToken, objectId) => {
  return axios.get(`${API_URL}/objects/${objectId}/document`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getObjectDocumentbyId = (authToken, objectId, documentId) => {
  return axios.get(`${API_URL}/objects/${objectId}/document/${documentId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const postDocument = (authToken, objectId, name, url) => {
  return axios.post(`${API_URL}/objects/${objectId}/document`, 
    {
      "name": name,
      "url": url,
    },
    { 
      headers: {
      'Authorization': `Bearer ${authToken}`,
      }     
    }
  );
}

export const deleteDocument = (authToken, objectId, documentId) => {
  return axios.delete(`${API_URL}/objects/${objectId}/document/${documentId}`, 
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}


export const postPdf = (authToken, formData) => {
  return axios.post(`${WORKERS_URL}/pdfs/upload`, 
    formData,
    {
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    }
  )
}


export const postWorkflow = (authToken, objectId, workflow) => {
  return axios.post(`${API_URL}/object-workflows/${objectId}/ai-create`, 
    workflow,
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getUser = (authToken, workflow) => {
  return axios.get(`${API_URL}/assignment/workflow/${workflow}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const postPresetPrompt = (authToken, title, description) => {
  return axios.post(`${API_URL}/preset-prompt`, 
    {'title': title, 'description': description},
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getPresetPrompts = (authToken) => {
  return axios.get(`${API_URL}/preset-prompt`, 
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const deletePresetPrompt = (authToken, promptId) => {
  return axios.delete(`${API_URL}/preset-prompt/${promptId}`, 
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getCompanyAssignments = (authToken, filters) => {
  const workFilter = filters[0]==="Todos" ? '': 'workflowName='+filters[0]+'&';
  const userFilter = filters[1]==="Todos" ? '': 'userName='+filters[1]+'&';
  const stateFilter = filters[2]==="Todos" ? '': 'state='+filters[2];

  return axios.get(`${API_URL}/assignment/filter?${workFilter+userFilter+stateFilter}`, 
    {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getCompanyAssignmentById = (authToken, assignmentId) => {
  return axios.get(`${API_URL}/assignment/${assignmentId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getCompanyUsers = (authToken, companyId) => {
  return axios.get(`${API_URL}/company/${companyId}/user`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const getUserData = (authToken) => {
  return axios.get(`${API_URL}/profile`, {
    headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}

export const postExec = (authToken, userId, workflowId) => {
  return axios.post(`${API_URL}/assignment/user/${userId}/workflow/${workflowId}`,
    {'userId': userId, 'workflowId':workflowId}, 
    {headers: {
      'Authorization': `Bearer ${authToken}`,
    },
  });
}