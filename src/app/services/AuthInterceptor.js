(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthInterceptor', ['$q', '$window', function($q, $window) {
      return {
        request: function(config) {
          config.headers = config.headers || {};
          var token = $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401 || rejection.status === 403) {
            console.error('Authentication error:', rejection);
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();