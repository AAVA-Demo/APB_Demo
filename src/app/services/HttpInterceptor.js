(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptor', ['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          return config;
        },
        requestError: function(rejection) {
          return $q.reject(rejection);
        },
        response: function(response) {
          return response;
        },
        responseError: function(rejection) {
          var NotificationService = $injector.get('NotificationService');
          var message = 'An error occurred';
          if (rejection.status === 404) {
            message = 'Resource not found';
          } else if (rejection.status === 500) {
            message = 'Server error occurred';
          } else if (rejection.status === 401) {
            message = 'Unauthorized access';
          }
          NotificationService.error(message);
          console.error('HTTP Error:', rejection);
          return $q.reject(rejection);
        }
      };
    }]);
})();