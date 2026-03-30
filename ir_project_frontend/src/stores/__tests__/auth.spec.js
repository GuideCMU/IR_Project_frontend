import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { authStore } from '../../authStore';
import axios from 'axios';

// Mock axios and localStorage
vi.mock('axios');

describe('AuthStore - Unit Tests', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
    
    // Mock localStorage
    const localStorageMock = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    };
    global.localStorage = localStorageMock;
    
    // Reset auth store state
    authStore.token = '';
    authStore.username = '';
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  // ==========================================
  // UNIT TEST 1: Successful Login
  // ==========================================
  describe('login()', () => {
    it('should set token and username after successful login', async () => {
      // Arrange
      const mockUsername = 'testuser';
      const mockPassword = 'password123';
      const mockAccessToken = 'mock_jwt_token_123';

      axios.post.mockResolvedValueOnce({
        data: {
          access_token: mockAccessToken,
          username: mockUsername,
        },
      });

      // Act
      await authStore.login(mockUsername, mockPassword);

      // Assert
      expect(authStore.token).toBe(mockAccessToken);
      expect(authStore.username).toBe(mockUsername);
      expect(axios.post).toHaveBeenCalledWith(
        'http://127.0.0.1:5001/login',
        expect.any(Object)
      );
    });

    it('should save token and username to localStorage after successful login', async () => {
      // Arrange
      const mockUsername = 'alice';
      const mockPassword = 'secure123';
      const mockAccessToken = 'jwt_token_456';

      axios.post.mockResolvedValueOnce({
        data: {
          access_token: mockAccessToken,
          username: mockUsername,
        },
      });

      // Act
      await authStore.login(mockUsername, mockPassword);

      // Assert
      expect(localStorage.setItem).toHaveBeenCalledWith('token', mockAccessToken);
      expect(localStorage.setItem).toHaveBeenCalledWith('username', mockUsername);
    });

    it('should send correct form data to the login endpoint', async () => {
      // Arrange
      const mockUsername = 'bob';
      const mockPassword = 'pass456';

      axios.post.mockResolvedValueOnce({
        data: {
          access_token: 'token_xyz',
          username: mockUsername,
        },
      });

      // Act
      await authStore.login(mockUsername, mockPassword);

      // Assert
      const callArgs = axios.post.mock.calls[0];
      const endpoint = callArgs[0];
      const formData = callArgs[1];

      expect(endpoint).toBe('http://127.0.0.1:5001/login');
      expect(formData.get('username')).toBe(mockUsername);
      expect(formData.get('password')).toBe(mockPassword);
    });

    it('should throw error on failed login', async () => {
      // Arrange
      axios.post.mockRejectedValueOnce(
        new Error('Invalid credentials')
      );

      // Act & Assert
      await expect(
        authStore.login('invaliduser', 'wrongpassword')
      ).rejects.toThrow('Invalid credentials');
    });
  });

  // ==========================================
  // UNIT TEST 2: isLoggedIn Getter
  // ==========================================
  describe('isLoggedIn getter', () => {
    it('should return true when token is present', () => {
      // Arrange
      authStore.token = 'valid_token';

      // Act
      const result = authStore.isLoggedIn;

      // Assert
      expect(result).toBe(true);
    });

    it('should return false when token is empty', () => {
      // Arrange
      authStore.token = '';

      // Act
      const result = authStore.isLoggedIn;

      // Assert
      expect(result).toBe(false);
    });

    it('should return false when token is not set', () => {
      // Arrange
      authStore.token = '';
      authStore.username = 'someuser';

      // Act
      const result = authStore.isLoggedIn;

      // Assert
      expect(result).toBe(false);
    });
  });

  // ==========================================
  // UNIT TEST 3: Logout Functionality
  // ==========================================
  describe('logout()', () => {
    it('should clear token and username', () => {
      // Arrange
      authStore.token = 'existing_token';
      authStore.username = 'existinguser';

      // Mock window.location.reload
      vi.stubGlobal('location', { reload: vi.fn() });

      // Act
      authStore.logout();

      // Assert
      expect(authStore.token).toBe('');
      expect(authStore.username).toBe('');
    });

    it('should remove token and username from localStorage', () => {
      // Arrange
      authStore.token = 'token_to_clear';
      authStore.username = 'user_to_clear';

      // Mock window.location.reload
      vi.stubGlobal('location', { reload: vi.fn() });

      // Act
      authStore.logout();

      // Assert
      expect(localStorage.removeItem).toHaveBeenCalledWith('token');
      expect(localStorage.removeItem).toHaveBeenCalledWith('username');
    });

    it('should trigger page reload after logout', () => {
      // Arrange
      const reloadMock = vi.fn();
      vi.stubGlobal('location', { reload: reloadMock });

      authStore.token = 'temp_token';
      authStore.username = 'tempuser';

      // Act
      authStore.logout();

      // Assert
      expect(reloadMock).toHaveBeenCalled();
    });

    it('should set isLoggedIn to false after logout', () => {
      // Arrange
      authStore.token = 'some_token';
      authStore.username = 'someuser';
      vi.stubGlobal('location', { reload: vi.fn() });

      // Act
      authStore.logout();

      // Assert
      expect(authStore.isLoggedIn).toBe(false);
    });
  });

  // ==========================================
  // UNIT TEST 4: Edge Cases and Empty Data
  // ==========================================
  describe('edge cases', () => {
    it('should handle empty username on login', async () => {
      // Arrange
      axios.post.mockResolvedValueOnce({
        data: {
          access_token: 'token_123',
          username: '',
        },
      });

      // Act
      await authStore.login('', 'password');

      // Assert
      expect(authStore.token).toBe('token_123');
      expect(authStore.username).toBe('');
    });

    it('should handle login response without username field', async () => {
      // Arrange
      axios.post.mockResolvedValueOnce({
        data: {
          access_token: 'token_456',
        },
      });

      // Act
      await authStore.login('user', 'pass');

      // Assert
      expect(authStore.token).toBe('token_456');
    });

    it('should update token on re-login', async () => {
      // Arrange
      authStore.token = 'old_token';
      authStore.username = 'olduser';

      axios.post.mockResolvedValueOnce({
        data: {
          access_token: 'new_token',
          username: 'newuser',
        },
      });

      // Act
      await authStore.login('newuser', 'newpass');

      // Assert
      expect(authStore.token).toBe('new_token');
      expect(authStore.username).toBe('newuser');
    });
  });
});
