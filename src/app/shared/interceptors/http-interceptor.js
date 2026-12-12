(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('HttpInterceptor', ['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          var token = sessionStorage.getItem('authToken');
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
            var $window = $injector.get('$window');
            $window.location.href = '#/login';
          }
          return $q.reject(rejection);
        }
      };
    }]);
})();