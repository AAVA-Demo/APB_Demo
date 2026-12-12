(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', function($http, $window) {
      const TOKEN_KEY = 'auth_token';
      let cachedToken = null;
      this.isAuthenticated = function() {
        const token = this.getToken();
        return !!token;
      };
      this.getToken = function() {
        if (cachedToken) return cachedToken;
        cachedToken = $window.localStorage.getItem(TOKEN_KEY) || 'mock-jwt-token-' + Date.now();
        if (!$window.localStorage.getItem(TOKEN_KEY)) {
          $window.localStorage.setItem(TOKEN_KEY, cachedToken);
        }
        return cachedToken;
      };
      this.setToken = function(token) {
        cachedToken = token;
        $window.localStorage.setItem(TOKEN_KEY, token);
      };
      this.clearToken = function() {
        cachedToken = null;
        $window.localStorage.removeItem(TOKEN_KEY);
      };
      this.attachAuthHeader = function(config) {
        config.headers = config.headers || {};
        config.headers.Authorization = 'Bearer ' + this.getToken();
        return config;
      };
    }])
    .factory('AuthInterceptor', ['AuthService', '$q', function(AuthService, $q) {
      return {
        request: function(config) {
          if (config.url.indexOf('/api/') !== -1) {
            config = AuthService.attachAuthHeader(config);
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            console.error('Authentication failed, token may be invalid');
          }
          return $q.reject(rejection);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('AuthInterceptor');
    }]);
})();