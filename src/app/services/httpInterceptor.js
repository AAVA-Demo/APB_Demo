(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('httpInterceptor', ['$q', function($q) {
      return {
        request: function(config) {
          const token = sessionStorage.getItem('authToken');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          console.error('API Error:', rejection);
          if (rejection.status === 401) {
            alert('Session expired. Please login again.');
          } else if (rejection.status === 500) {
            alert('Server error. Please try again later.');
          } else {
            alert('An error occurred: ' + (rejection.data?.message || 'Unknown error'));
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();