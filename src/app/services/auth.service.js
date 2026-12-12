(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      this.getAuthToken = function() {
        return $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
      };
      this.setAuthToken = function(token) {
        $window.sessionStorage.setItem('authToken', token);
      };
      this.isAuthenticated = function() {
        return !!this.getAuthToken();
      };
    }]);
})();