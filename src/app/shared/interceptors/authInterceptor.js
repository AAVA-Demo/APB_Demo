(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authInterceptor', ['$q', '$window', function($q, $window) {
      return {
        request: function(config) {
          const token = $window.localStorage.getItem('authToken');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            $window.localStorage.removeItem('authToken');
            $window.location.href = '#/login';
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();