(function() {
  'use strict';
  angular.module('creditCardApp').factory('httpInterceptor', ['$q', '$window', 'AuthService', 'NotificationService', function($q, $window, AuthService, NotificationService) {
    return {
      request: function(config) {
        var token = AuthService.getToken();
        if (token) {
          config.headers.Authorization = 'Bearer ' + token;
        }
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401) {
          NotificationService.error('Session expired. Please login again.');
          AuthService.logout();
        } else if (rejection.status >= 500) {
          NotificationService.error('Server error. Please try again later.');
        } else if (rejection.status === 404) {
          NotificationService.error('Resource not found.');
        }
        return $q.reject(rejection);
      }
    };
  }]);
})();