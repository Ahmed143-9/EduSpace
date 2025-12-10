import apiService from './api';

class AuthService {
  // Login user
  async login(email, password) {
    try {
      const response = await apiService.login({ email, password });
      if (response.token) {
        // Store token in api service for future requests
        apiService.setAuthToken(response.token);
        // Store in localStorage for persistence
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }
      return response;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  }

  // Register user
  async register(name, email, password) {
    try {
      const response = await apiService.register({ name, email, password });
      if (response.token) {
        // Store token in api service for future requests
        apiService.setAuthToken(response.token);
        // Store in localStorage for persistence
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }
      return response;
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  }

  // Logout user
  async logout() {
    try {
      await apiService.logout();
    } catch (error) {
      console.warn('Logout API call failed:', error);
    } finally {
      // Always clear local data
      apiService.removeAuthToken();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  // Get current user
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem('token');
    return !!token;
  }

  // Get token
  getToken() {
    return localStorage.getItem('token');
  }

  // Refresh token (if applicable)
  async refreshToken() {
    // Implementation would depend on your backend
    // This is a placeholder for token refresh logic
    console.log('Token refresh logic would go here');
  }
}

// Export singleton instance
const authService = new AuthService();
export default authService;