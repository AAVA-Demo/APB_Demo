(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('httpInterceptor', ['$q', 'authService', function($q, authService) {
      return {
        request: function(config) {
          const token = authService.getToken();
          if (token && config.url.indexOf('/api/') !== -1) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401 || rejection.status === 403) {
            console.error('Authentication error:', rejection.status);
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();