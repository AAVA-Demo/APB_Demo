(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('authInterceptor', ['AuthService', '$q', '$window', function(AuthService, $q, $window) {
      return {
        request: function(config) {
          config.headers = config.headers || {};
          var token = AuthService.getToken();
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            AuthService.logout();
            $window.location.href = '/login';
          }
          return $q.reject(rejection);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('authInterceptor');
    }]);
})();