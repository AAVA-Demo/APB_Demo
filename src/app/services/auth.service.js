(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      this.getToken = function() {
        return $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
      };
      this.setToken = function(token) {
        $window.sessionStorage.setItem('authToken', token);
      };
      this.isAuthenticated = function() {
        return !!this.getToken();
      };
    }]);
})();