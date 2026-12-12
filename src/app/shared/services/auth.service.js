(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', 'API_ENDPOINTS', function($http, $window, API_ENDPOINTS) {
      const self = this;
      self.validateUser = function() {
        return $http.get(API_ENDPOINTS.AUTH_VALIDATE)
          .then(function(response) {
            if (response.data && response.data.userId) {
              $window.sessionStorage.setItem('userId', response.data.userId);
              $window.sessionStorage.setItem('authToken', response.data.token);
              return response.data;
            }
            throw new Error('Invalid session');
          })
          .catch(function(error) {
            console.error('Auth validation failed:', error);
            throw error;
          });
      };
      self.getUserId = function() {
        return $window.sessionStorage.getItem('userId') || 'user123';
      };
      self.getAuthToken = function() {
        return $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
      };
    }]);
})();