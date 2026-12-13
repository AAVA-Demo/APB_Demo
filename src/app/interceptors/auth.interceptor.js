(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authInterceptor', ['$q', '$window', 'AuthService', function($q, $window, AuthService) {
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
            AuthService.removeToken();
            $window.location.href = '#!/login';
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();