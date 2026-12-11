(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var token = $window.sessionStorage.getItem('authToken') || 'mock-jwt-token-12345';
      this.getToken = function() {
        return token;
      };
      this.isAuthenticated = function() {
        return !!token;
      };
      this.setToken = function(newToken) {
        token = newToken;
        $window.sessionStorage.setItem('authToken', newToken);
      };
      this.logout = function() {
        token = null;
        $window.sessionStorage.removeItem('authToken');
      };
    }])
    .factory('AuthInterceptor', ['AuthService', function(AuthService) {
      return {
        request: function(config) {
          var token = AuthService.getToken();
          if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(response) {
          if (response.status === 401) {
            console.error('Unauthorized access, please login');
          }
          return Promise.reject(response);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('AuthInterceptor');
    }]);
})();