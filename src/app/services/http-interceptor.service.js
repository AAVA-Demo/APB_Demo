(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptorService', ['$q', '$injector', HttpInterceptorService]);
  function HttpInterceptorService($q, $injector) {
    return {
      request: function(config) {
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401) {
          console.error('Unauthorized access');
        } else if (rejection.status === 500) {
          console.error('Server error occurred');
        } else {
          console.error('Request failed:', rejection);
        }
        return $q.reject(rejection);
      }
    };
  }
})();