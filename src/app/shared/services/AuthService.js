(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      this.isAuthenticated = function() {
        return !!$window.localStorage.getItem('authToken');
      };
      this.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      this.clearToken = function() {
        $window.localStorage.removeItem('authToken');
      };
    }]);
})();