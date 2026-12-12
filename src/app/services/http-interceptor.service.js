(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptorService', ['$q', 'toastr', 'AuthService', function($q, toastr, AuthService) {
      return {
        request: function(config) {
          const token = AuthService.getAuthToken();
          if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          console.error('HTTP Error:', rejection);
          if (rejection.status === 401) {
            toastr.error('Authentication failed. Please login again.', 'Error');
          } else if (rejection.status === 403) {
            toastr.error('Access denied.', 'Error');
          } else if (rejection.status >= 500) {
            toastr.error('Server error. Please try again later.', 'Error');
          } else if (rejection.status === -1) {
            toastr.error('Network error. Please check your connection.', 'Error');
          } else {
            toastr.error('An error occurred. Please try again.', 'Error');
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();