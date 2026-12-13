(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptor', ['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          const AuthService = $injector.get('AuthService');
          const token = AuthService.getToken();
          if (token && config.url.indexOf('/api/') !== -1) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        requestError: function(rejection) {
          return $q.reject(rejection);
        },
        response: function(response) {
          return response;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            const AuthService = $injector.get('AuthService');
            AuthService.logout();
            window.location.href = '#!/login';
          } else if (rejection.status === 403) {
            console.error('Access forbidden:', rejection);
          } else if (rejection.status >= 500) {
            console.error('Server error:', rejection);
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();