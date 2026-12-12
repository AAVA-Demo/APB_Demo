(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$http', '$q', function($http, $q) {
      const TOKEN_KEY = 'auth_token';
      this.getToken = function() {
        return localStorage.getItem(TOKEN_KEY) || 'mock-jwt-token-12345';
      };
      this.setToken = function(token) {
        localStorage.setItem(TOKEN_KEY, token);
      };
      this.isAuthenticated = function() {
        return !!this.getToken();
      };
      this.logout = function() {
        localStorage.removeItem(TOKEN_KEY);
      };
    }])
    .factory('authInterceptor', ['authService', function(authService) {
      return {
        request: function(config) {
          const token = authService.getToken();
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(response) {
          if (response.status === 401) {
            authService.logout();
            window.location.href = '#!/login';
          }
          return Promise.reject(response);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('authInterceptor');
    }]);
})();