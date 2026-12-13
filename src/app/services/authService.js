(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      this.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'demo-token-12345';
      };
      this.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      this.isAuthenticated = function() {
        return !!this.getToken();
      };
    }]);
})();