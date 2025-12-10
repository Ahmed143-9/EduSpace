// api.js - Centralized API service

class ApiService {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
    this.token = null;
  }

  // Set authentication token
  setAuthToken(token) {
    this.token = token;
  }

  // Remove authentication token
  removeAuthToken() {
    this.token = null;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { 'Authorization': `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${error.message}`);
      throw error;
    }
  }

  // GET request
  async get(endpoint, options = {}) {
    return this.request(endpoint, { method: 'GET', ...options });
  }

  // POST request
  async post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
      ...options,
    });
  }

  // PUT request
  async put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...options,
    });
  }

  // DELETE request
  async delete(endpoint, options = {}) {
    return this.request(endpoint, { method: 'DELETE', ...options });
  }

  // Authentication APIs
  async login(credentials) {
    return this.post('/auth/login', credentials);
  }

  async register(userData) {
    return this.post('/auth/register', userData);
  }

  async logout() {
    return this.post('/auth/logout');
  }

  // User APIs
  async getCurrentUser() {
    return this.get('/users/me');
  }

  async updateUser(userData) {
    return this.put('/users/me', userData);
  }

  // Course APIs
  async getCourses(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/courses${queryString ? `?${queryString}` : ''}`;
    return this.get(endpoint);
  }

  async getCourseById(id) {
    return this.get(`/courses/${id}`);
  }

  async createCourse(courseData) {
    return this.post('/courses', courseData);
  }

  async updateCourse(id, courseData) {
    return this.put(`/courses/${id}`, courseData);
  }

  async deleteCourse(id) {
    return this.delete(`/courses/${id}`);
  }

  // Exam APIs
  async getExams(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/exams${queryString ? `?${queryString}` : ''}`;
    return this.get(endpoint);
  }

  async getExamById(id) {
    return this.get(`/exams/${id}`);
  }

  async submitExamAnswers(examId, answers) {
    return this.post(`/exams/${examId}/submit`, answers);
  }

  // Payment APIs
  async processPayment(paymentData) {
    return this.post('/payments/process', paymentData);
  }

  async getPaymentHistory() {
    return this.get('/payments/history');
  }

  // Library APIs
  async getLibraryResources(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/library${queryString ? `?${queryString}` : ''}`;
    return this.get(endpoint);
  }

  async getLibraryResourceById(id) {
    return this.get(`/library/${id}`);
  }
}

// Export singleton instance
const apiService = new ApiService();
export default apiService;