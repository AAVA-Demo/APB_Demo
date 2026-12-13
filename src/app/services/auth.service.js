(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', function($window, $http) {
      const TOKEN_KEY = 'cc_auth_token';
      this.init = function() {
        const token = $window.localStorage.getItem(TOKEN_KEY);
        if (!token) {
          const mockToken = 'mock_jwt_token_' + Date.now();
          $window.localStorage.setItem(TOKEN_KEY, mockToken);
        }
      };
      this.getAuthToken = function() {
        return $window.localStorage.getItem(TOKEN_KEY);
      };
      this.setAuthToken = function(token) {
        $window.localStorage.setItem(TOKEN_KEY, token);
      };
      this.clearAuthToken = function() {
        $window.localStorage.removeItem(TOKEN_KEY);
      };
    }])
    .factory('authInterceptor', ['$q', 'AuthService', '$window', function($q, AuthService, $window) {
      return {
        request: function(config) {
          const token = AuthService.getAuthToken();
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            AuthService.clearAuthToken();
            $window.location.href = '#/login';
          }
          return $q.reject(rejection);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('authInterceptor');
    }]);