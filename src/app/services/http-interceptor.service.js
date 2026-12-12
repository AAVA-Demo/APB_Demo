(function() {
  'use strict';
  angular.module('creditCardApp').factory('HttpInterceptor', ['$q', '$injector', function($q, $injector) {
    return {
      request: function(config) {
        var AuthService = $injector.get('AuthService');
        if (AuthService.isAuthenticated()) {
          config.headers = config.headers || {};
          config.headers['Authorization'] = 'Bearer token_' + AuthService.getUserId();
        }
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401) {
          console.error('Unauthorized access');
        } else if (rejection.status >= 500) {
          console.error('Server error:', rejection.statusText);
        }
        return $q.reject(rejection);
      }
    };
  }]).config(['$httpProvider', function($httpProvider) {
    $httpProvider.interceptors.push('HttpInterceptor');
  }]);
})();