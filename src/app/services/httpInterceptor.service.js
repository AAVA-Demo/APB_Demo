(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('httpInterceptor', ['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          var token = localStorage.getItem('authToken');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        requestError: function(rejection) {
          return $q.reject(rejection);
        },
        response: function(response) {
          return response;
        },
        responseError: function(rejection) {
          console.error('HTTP Error:', rejection.status, rejection.statusText);
          if (rejection.status === 401) {
            console.error('Unauthorized access');
          } else if (rejection.status === 500) {
            console.error('Server error');
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();