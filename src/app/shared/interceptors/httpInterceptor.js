(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('httpInterceptor', ['$q', '$injector', function($q, $injector) {
      return {
        request: function(config) {
          return config;
        },
        requestError: function(rejection) {
          return $q.reject(rejection);
        },
        response: function(response) {
          return response;
        },
        responseError: function(rejection) {
          var $timeout = $injector.get('$timeout');
          $timeout(function() {
            console.error('HTTP Error:', rejection.status, rejection.statusText);
          });
          return $q.reject(rejection);
        }
      };
    }]);
})();