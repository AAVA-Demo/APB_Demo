(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptorService', ['$q', 'AuthService', 'NotificationService', function($q, AuthService, NotificationService) {
      return {
        request: function(config) {
          if (AuthService.isAuthenticated()) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + AuthService.getToken();
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            NotificationService.error('Unauthorized access. Please login.');
          } else if (rejection.status >= 500) {
            NotificationService.error('Server error. Please try again later.');
          } else if (rejection.status >= 400) {
            NotificationService.error('Request failed: ' + (rejection.data.message || 'Bad request'));
          }
          console.error('HTTP Error:', rejection);
          return $q.reject(rejection);
        }
      };
    }]);
})();