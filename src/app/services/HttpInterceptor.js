(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptor', ['$q', '$injector', HttpInterceptor]);
  function HttpInterceptor($q, $injector) {
    return {
      request: function(config) {
        var AuthService = $injector.get('AuthService');
        var token = AuthService.getToken();
        if (token) {
          config.headers = config.headers || {};
          config.headers.Authorization = 'Bearer ' + token;
        }
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401) {
          var AuthService = $injector.get('AuthService');
          AuthService.logout();
        }
        return $q.reject(rejection);
      }
    };
  }
})();