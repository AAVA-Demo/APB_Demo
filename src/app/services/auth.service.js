(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', function($http, $window) {
      this.validateSession = function() {
        const token = $window.sessionStorage.getItem('authToken');
        if (!token) {
          const mockToken = 'mock-jwt-token-' + Date.now();
          $window.sessionStorage.setItem('authToken', mockToken);
        }
        return true;
      };
      this.isAuthenticated = function() {
        return !!$window.sessionStorage.getItem('authToken');
      };
    }]);
})();