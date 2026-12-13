(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', function($window, $q) {
      var self = this;
      self.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
      };
      self.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      self.isAuthenticated = function() {
        return !!self.getToken();
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
      };
    }]);
})();