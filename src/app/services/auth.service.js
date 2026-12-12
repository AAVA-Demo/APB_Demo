(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$http', '$window', '$q'];
  function AuthService($http, $window, $q) {
    var authToken = null;
    this.validateSession = function() {
      var deferred = $q.defer();
      var token = $window.sessionStorage.getItem('authToken');
      if (token) {
        authToken = token;
        deferred.resolve(token);
      } else {
        authToken = 'mock-token-' + Date.now();
        $window.sessionStorage.setItem('authToken', authToken);
        deferred.resolve(authToken);
      }
      return deferred.promise;
    };
    this.getAuthToken = function() {
      return authToken || $window.sessionStorage.getItem('authToken');
    };
    this.logout = function() {
      authToken = null;
      $window.sessionStorage.removeItem('authToken');
    };
  }
})();