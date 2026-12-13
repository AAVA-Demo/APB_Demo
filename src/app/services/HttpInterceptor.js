(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptor', ['$q', '$injector', '$window', function($q, $injector, $window) {
      return {
        request: function(config) {
          var token = $window.localStorage.getItem('auth_token');
          if (token) {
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
            console.error('Unauthorized access');
            var $location = $injector.get('$location');
            $location.path('/login');
          } else if (rejection.status >= 500) {
            console.error('Server error:', rejection.data);
          }
          return $q.reject(rejection);
        }
      };
    }]);
  HttpInterceptor.$inject = ['$q', '$injector', '$window'];
})();