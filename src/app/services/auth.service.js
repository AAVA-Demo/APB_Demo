(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      const self = this;
      self.isAuthenticated = function() {
        return !!$window.sessionStorage.getItem('authToken');
      };
      self.getToken = function() {
        return $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
      };
      self.setToken = function(token) {
        $window.sessionStorage.setItem('authToken', token);
      };
      if (!self.isAuthenticated()) {
        self.setToken('mock-token-12345');
      }
    }]);
})();