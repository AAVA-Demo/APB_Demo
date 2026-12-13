(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthService', ['$window', function($window) {
      return {
        getToken: function() {
          return $window.localStorage.getItem('authToken') || 'mock-token-12345';
        },
        getUserId: function() {
          return $window.localStorage.getItem('userId') || 'user-001';
        },
        setToken: function(token) {
          $window.localStorage.setItem('authToken', token);
        },
        setUserId: function(userId) {
          $window.localStorage.setItem('userId', userId);
        }
      };
    }])
    .factory('HttpInterceptor', ['AuthService', function(AuthService) {
      return {
        request: function(config) {
          if (config.url.indexOf('/api/') !== -1) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + AuthService.getToken();
          }
          return config;
        },
        responseError: function(response) {
          if (response.status === 401) {
            console.error('Unauthorized access');
          }
          return Promise.reject(response);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('HttpInterceptor');
    }]);
})();