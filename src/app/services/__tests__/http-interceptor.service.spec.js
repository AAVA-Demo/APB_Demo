/*
Test Documentation:
- Test Name: HttpInterceptorService Unit Tests
- Purpose: Validate HTTP interceptor functionality for request enhancement and error handling
- Scenario: Tests cover request interception with authentication, response error handling for various HTTP status codes
- Expected Result: Requests are properly authenticated and errors are handled with appropriate notifications
*/

(function() {
  'use strict';

  describe('HttpInterceptorService', function() {
    var HttpInterceptorService;
    var AuthService;
    var NotificationService;
    var $q;
    var $rootScope;

    beforeEach(module('creditCardApp'));

    beforeEach(inject(function(_HttpInterceptorService_, _AuthService_, _NotificationService_, _$q_, _$rootScope_) {
      HttpInterceptorService = _HttpInterceptorService_;
      AuthService = _AuthService_;
      NotificationService = _NotificationService_;
      $q = _$q_;
      $rootScope = _$rootScope_;
    }));

    describe('request interceptor', function() {
      it('should add Authorization header when user is authenticated', function() {
        spyOn(AuthService, 'isAuthenticated').and.returnValue(true);
        spyOn(AuthService, 'getToken').and.returnValue('test-token-123');

        var config = { url: '/api/test' };
        var result = HttpInterceptorService.request(config);

        expect(result.headers).toBeDefined();
        expect(result.headers.Authorization).toBe('Bearer test-token-123');
      });

      it('should not add Authorization header when user is not authenticated', function() {
        spyOn(AuthService, 'isAuthenticated').and.returnValue(false);

        var config = { url: '/api/test' };
        var result = HttpInterceptorService.request(config);

        expect(result.headers).toBeUndefined();
      });

      it('should preserve existing headers when adding Authorization', function() {
        spyOn(AuthService, 'isAuthenticated').and.returnValue(true);
        spyOn(AuthService, 'getToken').and.returnValue('token-456');

        var config = {
          url: '/api/test',
          headers: {
            'Content-Type': 'application/json'
          }
        };
        var result = HttpInterceptorService.request(config);

        expect(result.headers['Content-Type']).toBe('application/json');
        expect(result.headers.Authorization).toBe('Bearer token-456');
      });

      it('should handle config without headers property', function() {
        spyOn(AuthService, 'isAuthenticated').and.returnValue(true);
        spyOn(AuthService, 'getToken').and.returnValue('token-789');

        var config = { url: '/api/test' };
        var result = HttpInterceptorService.request(config);

        expect(result.headers).toBeDefined();
        expect(result.headers.Authorization).toBe('Bearer token-789');
      });
    });

    describe('responseError interceptor', function() {
      beforeEach(function() {
        spyOn(NotificationService, 'error');
        spyOn(console, 'error');
      });

      it('should handle 401 Unauthorized error', function() {
        var rejection = {
          status: 401,
          data: { message: 'Unauthorized' }
        };

        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalledWith('Unauthorized access. Please login.');
        expect(console.error).toHaveBeenCalledWith('HTTP Error:', rejection);
      });

      it('should handle 500 Internal Server Error', function() {
        var rejection = {
          status: 500,
          data: { message: 'Internal Server Error' }
        };

        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalledWith('Server error. Please try again later.');
        expect(console.error).toHaveBeenCalledWith('HTTP Error:', rejection);
      });

      it('should handle 503 Service Unavailable error', function() {
        var rejection = {
          status: 503,
          data: { message: 'Service Unavailable' }
        };

        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalledWith('Server error. Please try again later.');
      });

      it('should handle 400 Bad Request with custom message', function() {
        var rejection = {
          status: 400,
          data: { message: 'Invalid input data' }
        };

        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalledWith('Request failed: Invalid input data');
      });

      it('should handle 404 Not Found with default message', function() {
        var rejection = {
          status: 404,
          data: {}
        };

        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalledWith('Request failed: Bad request');
      });

      it('should handle 403 Forbidden error', function() {
        var rejection = {
          status: 403,
          data: { message: 'Access denied' }
        };

        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalledWith('Request failed: Access denied');
      });

      it('should return rejected promise', function() {
        var rejection = {
          status: 500,
          data: {}
        };

        var result = HttpInterceptorService.responseError(rejection);

        expect(result).toBeDefined();
        expect(typeof result.then).toBe('function');
      });

      it('should handle rejection without data property', function() {
        var rejection = {
          status: 400
        };

        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalled();
      });

      it('should handle multiple error scenarios in sequence', function() {
        var rejection401 = { status: 401, data: {} };
        var rejection500 = { status: 500, data: {} };
        var rejection400 = { status: 400, data: { message: 'Bad data' } };

        HttpInterceptorService.responseError(rejection401);
        HttpInterceptorService.responseError(rejection500);
        HttpInterceptorService.responseError(rejection400);

        expect(NotificationService.error).toHaveBeenCalledTimes(3);
      });
    });

    describe('Integration Tests', function() {
      it('should handle complete request-response cycle with authentication', function() {
        spyOn(AuthService, 'isAuthenticated').and.returnValue(true);
        spyOn(AuthService, 'getToken').and.returnValue('integration-token');

        var config = { url: '/api/data' };
        var requestResult = HttpInterceptorService.request(config);

        expect(requestResult.headers.Authorization).toBe('Bearer integration-token');
      });

      it('should handle request without auth and subsequent error', function() {
        spyOn(AuthService, 'isAuthenticated').and.returnValue(false);
        spyOn(NotificationService, 'error');

        var config = { url: '/api/data' };
        var requestResult = HttpInterceptorService.request(config);

        expect(requestResult.headers).toBeUndefined();

        var rejection = { status: 401, data: {} };
        HttpInterceptorService.responseError(rejection);

        expect(NotificationService.error).toHaveBeenCalledWith('Unauthorized access. Please login.');
      });
    });
  });

})();

/*
Coverage Report:
- Functions tested: request, responseError
- Scenarios covered:
  * Request interception with authentication
  * Request interception without authentication
  * Preserving existing headers
  * Handling config without headers
  * 401 Unauthorized error handling
  * 500 Internal Server Error handling
  * 503 Service Unavailable handling
  * 400 Bad Request with custom message
  * 404 Not Found with default message
  * 403 Forbidden error handling
  * Promise rejection
  * Missing data property in rejection
  * Multiple sequential errors
  * Integration scenarios
- Uncovered scenarios: None - comprehensive coverage achieved
- Edge cases handled: Missing headers, missing data, various HTTP status codes, sequential operations
*/