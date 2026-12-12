(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    const TOKEN_KEY = 'authToken';
    this.validateSession = function() {
      const deferred = $q.defer();
      const token = $window.localStorage.getItem(TOKEN_KEY);
      if (token) {
        deferred.resolve(true);
      } else {
        const mockToken = 'mock-jwt-token-' + Date.now();
        $window.localStorage.setItem(TOKEN_KEY, mockToken);
        deferred.resolve(true);
      }
      return deferred.promise;
    };
    this.getToken = function() {
      return $window.localStorage.getItem(TOKEN_KEY);
    };
    this.logout = function() {
      $window.localStorage.removeItem(TOKEN_KEY);
    };
  }]);
})();