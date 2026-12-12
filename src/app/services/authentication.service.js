(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthenticationService', ['$window', '$q', function($window, $q) {
      var token = null;
      return {
        validateSession: function() {
          var deferred = $q.defer();
          if (token || $window.sessionStorage.getItem('authToken')) {
            token = token || $window.sessionStorage.getItem('authToken');
            deferred.resolve(token);
          } else {
            token = 'mock-jwt-token-' + Date.now();
            $window.sessionStorage.setItem('authToken', token);
            deferred.resolve(token);
          }
          return deferred.promise;
        },
        getToken: function() {
          return token || $window.sessionStorage.getItem('authToken');
        }
      };
    }]);
})();