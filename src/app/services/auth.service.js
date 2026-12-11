(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', function($window, $http) {
      const self = this;
      self.getAuthToken = function() {
        return $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
      };
      self.setAuthToken = function(token) {
        $window.sessionStorage.setItem('authToken', token);
      };
      self.clearAuthToken = function() {
        $window.sessionStorage.removeItem('authToken');
      };
      self.isAuthenticated = function() {
        return !!self.getAuthToken();
      };
    }]);
})();