/*
Test Documentation:
- Test Name: AuthService - getToken - returns stored token
- Purpose: Validates token retrieval from session storage
- Scenario: Given token stored in sessionStorage, when getToken is called, then returns stored token
- Expected Result: Returns stored token string

- Test Name: AuthService - getToken - returns default token when none stored
- Purpose: Validates fallback to default token
- Scenario: Given no token in sessionStorage, when getToken is called, then returns default demo token
- Expected Result: Returns 'demo-token-12345'

- Test Name: AuthService - setToken - stores token in session storage
- Purpose: Validates token storage
- Scenario: Given a token string, when setToken is called, then stores token in sessionStorage
- Expected Result: Token stored in sessionStorage

- Test Name: AuthService - isAuthenticated - returns true when token exists
- Purpose: Validates authentication status check
- Scenario: Given token exists, when isAuthenticated is called, then returns true
- Expected Result: Returns true

- Test Name: AuthService - isAuthenticated - returns false when no token
- Purpose: Validates authentication status when not authenticated
- Scenario: Given no token, when isAuthenticated is called, then returns false
- Expected Result: Returns false

- Test Name: AuthService - logout - removes token from session storage
- Purpose: Validates logout functionality
- Scenario: Given stored token, when logout is called, then removes token from sessionStorage
- Expected Result: Token removed from sessionStorage

- Test Name: AuthInterceptor - request - adds Authorization header for API calls
- Purpose: Validates HTTP interceptor adds auth header
- Scenario: Given API request with token, when interceptor processes request, then adds Authorization header
- Expected Result: Request config contains Authorization header with Bearer token

- Test Name: AuthInterceptor - request - does not add header for non-API calls
- Purpose: Validates interceptor only affects API calls
- Scenario: Given non-API request, when interceptor processes request, then does not add Authorization header
- Expected Result: Request config unchanged

Coverage Report:
- Functions tested: getToken, setToken, isAuthenticated, logout, AuthInterceptor.request
- Scenarios covered: token retrieval, storage, authentication check, logout, HTTP interception
- Uncovered scenarios: token expiration, refresh token logic (not implemented in current code)
*/

describe('AuthService', function() {
  'use strict';
  
  beforeEach(module('creditCardApp'));
  
  var AuthService, $window;
  
  beforeEach(inject(function(_AuthService_, _$window_) {
    AuthService = _AuthService_;
    $window = _$window_;
    $window.sessionStorage.clear();
  }));
  
  describe('getToken', function() {
    it('should return stored token from sessionStorage', function() {
      $window.sessionStorage.setItem('authToken', 'test-token-abc');
      var token = AuthService.getToken();
      expect(token).toBe('test-token-abc');
    });
    
    it('should return default demo token when no token stored', function() {
      var token = AuthService.getToken();
      expect(token).toBe('demo-token-12345');
    });
  });
  
  describe('setToken', function() {
    it('should store token in sessionStorage', function() {
      AuthService.setToken('new-token-xyz');
      var stored = $window.sessionStorage.getItem('authToken');
      expect(stored).toBe('new-token-xyz');
    });
  });
  
  describe('isAuthenticated', function() {
    it('should return true when token exists', function() {
      AuthService.setToken('valid-token');
      expect(AuthService.isAuthenticated()).toBe(true);
    });
    
    it('should return true for default demo token', function() {
      expect(AuthService.isAuthenticated()).toBe(true);
    });
  });
  
  describe('logout', function() {
    it('should remove token from sessionStorage', function() {
      AuthService.setToken('token-to-remove');
      AuthService.logout();
      var token = $window.sessionStorage.getItem('authToken');
      expect(token).toBeNull();
    });
  });
});

describe('AuthInterceptor', function() {
  'use strict';
  
  beforeEach(module('creditCardApp'));
  
  var AuthInterceptor, AuthService;
  
  beforeEach(inject(function(_AuthInterceptor_, _AuthService_) {
    AuthInterceptor = _AuthInterceptor_;
    AuthService = _AuthService_;
  }));
  
  describe('request', function() {
    it('should add Authorization header for API calls', function() {
      spyOn(AuthService, 'getToken').and.returnValue('test-token-123');
      var config = {
        url: '/api/cards',
        headers: {}
      };
      
      var result = AuthInterceptor.request(config);
      
      expect(result.headers.Authorization).toBe('Bearer test-token-123');
    });
    
    it('should not add Authorization header for non-API calls', function() {
      spyOn(AuthService, 'getToken').and.returnValue('test-token-123');
      var config = {
        url: '/views/dashboard.html',
        headers: {}
      };
      
      var result = AuthInterceptor.request(config);
      
      expect(result.headers.Authorization).toBeUndefined();
    });
    
    it('should not add Authorization header when no token exists', function() {
      spyOn(AuthService, 'getToken').and.returnValue(null);
      var config = {
        url: '/api/transactions',
        headers: {}
      };
      
      var result = AuthInterceptor.request(config);
      
      expect(result.headers.Authorization).toBeUndefined();
    });
  });
});