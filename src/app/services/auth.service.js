(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthService', ['$window', '$q', function($window, $q) {
      var token = null;
      return {
        validateSession: function() {
          var deferred = $q.defer();
          if (token || $window.sessionStorage.getItem('authToken')) {
            token = token || $window.sessionStorage.getItem('authToken');
            deferred.resolve(token);
          } else {
            deferred.reject('No valid session');
          }
          return deferred.promise;
        },
        getToken: function() {
          return token || $window.sessionStorage.getItem('authToken');
        },
        isAuthenticated: function() {
          return !!(token || $window.sessionStorage.getItem('authToken'));
        },
        mockLogin: function() {
          token = 'mock-jwt-token-' + Date.now();
          $window.sessionStorage.setItem('authToken', token);
          return token;
        }
      };
    }]);
})();