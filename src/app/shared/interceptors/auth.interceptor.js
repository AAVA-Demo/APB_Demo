(function() {
  'use strict';
  angular.module('creditCardApp').factory('AuthInterceptor', AuthInterceptor);
  AuthInterceptor.$inject = ['$q', 'AuthService'];
  function AuthInterceptor($q, AuthService) {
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
          console.error('Unauthorized access - token may be invalid');
        }
        return $q.reject(rejection);
      }
    };
  }
})();