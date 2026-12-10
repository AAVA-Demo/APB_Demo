(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      this.getToken = function() {
        return $window.localStorage.getItem('jwt_token') || 'mock-jwt-token-12345';
      };
      this.setToken = function(token) {
        $window.localStorage.setItem('jwt_token', token);
      };
      this.isAuthenticated = function() {
        return !!this.getToken();
      };
    }]);
})();