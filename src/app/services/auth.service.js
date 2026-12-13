(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', '$q', function($window, $http, $q) {
      const TOKEN_KEY = 'auth_token';
      this.validateSession = function() {
        const token = $window.sessionStorage.getItem(TOKEN_KEY);
        if (token) {
          return $q.resolve(token);
        }
        const mockToken = 'mock-jwt-token-' + Date.now();
        $window.sessionStorage.setItem(TOKEN_KEY, mockToken);
        return $q.resolve(mockToken);
      };
      this.getToken = function() {
        return $window.sessionStorage.getItem(TOKEN_KEY);
      };
      this.setToken = function(token) {
        $window.sessionStorage.setItem(TOKEN_KEY, token);
      };
      this.clearToken = function() {
        $window.sessionStorage.removeItem(TOKEN_KEY);
      };
    }]);
})();