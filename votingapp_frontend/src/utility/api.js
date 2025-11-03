// API utility for backend communication
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Helper function for API calls
const apiCall = async (endpoint, method = 'GET', body = null) => {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(errorData.message || errorData.error || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
};

// Get all poll booths
export const getPollBooths = async () => {
  return apiCall('/api/voter/getPollBooths');
};

// Get all candidates/voters
export const getAllCandidates = async () => {
  return apiCall('/api/voter/getAllVoters');
};

// Create a new poll booth
export const createPollBooth = async (pollName, pollId) => {
  return apiCall('/api/voter/pollRegistration', 'POST', {
    pollName,
    pollId: Number(pollId),
  });
};

// Add a candidate
export const addCandidate = async (name, id) => {
  return apiCall('/api/voter/addCandidate', 'POST', {
    name,
    id: Number(id),
  });
};

// Cast a vote
export const castVote = async (voterId, pollId) => {
  return apiCall('/api/voter/vote', 'POST', {
    voterId: Number(voterId),
    pollId: Number(pollId),
  });
};

// Check if backend is running
export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    return response.ok;
  } catch {
    return false;
  }
};

