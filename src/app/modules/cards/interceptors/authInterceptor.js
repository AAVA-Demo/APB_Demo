(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authInterceptor', ['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          config.headers = config.headers || {};
          const token = 'mock-jwt-token-12345';
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            console.error('Unauthorized access - redirecting to login');
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();