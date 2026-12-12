(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authInterceptor', ['$q', '$window', 'authService', function($q, $window, authService) {
      return {
        request: function(config) {
          var token = authService.getToken();
          if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            authService.logout();
            $window.location.href = '#!/login';
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();