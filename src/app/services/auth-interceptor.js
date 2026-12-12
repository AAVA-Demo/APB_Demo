(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authInterceptor', ['AuthService', '$q', '$window', function(AuthService, $q, $window) {
      return {
        request: function(config) {
          const token = AuthService.getToken();
          if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            AuthService.clearToken();
            $window.location.href = '#!/login';
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();