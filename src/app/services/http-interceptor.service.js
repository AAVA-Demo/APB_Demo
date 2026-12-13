(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptorService', HttpInterceptorService);
  HttpInterceptorService.$inject = ['$q', '$injector', '$rootScope'];
  function HttpInterceptorService($q, $injector, $rootScope) {
    return {
      request: function(config) {
        var AuthService = $injector.get('AuthService');
        var token = AuthService.getAuthToken();
        if (token && config.url.indexOf('api') !== -1) {
          config.headers = config.headers || {};
          config.headers.Authorization = 'Bearer ' + token;
        }
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401) {
          $rootScope.$broadcast('auth:unauthorized');
        } else if (rejection.status >= 500) {
          $rootScope.$broadcast('http:serverError', rejection);
        }
        return $q.reject(rejection);
      }
    };
  }
})();