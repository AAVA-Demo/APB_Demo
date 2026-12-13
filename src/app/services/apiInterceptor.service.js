(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('apiInterceptor', ['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          var token = localStorage.getItem('authToken');
          if (token && config.url.indexOf('/api/') !== -1) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            console.error('Unauthorized access');
          } else if (rejection.status === 500) {
            console.error('Server error');
          } else if (rejection.status === -1) {
            console.error('Network error');
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();