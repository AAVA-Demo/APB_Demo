(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', function($window, $http) {
      var self = this;
      var authToken = null;
      var userId = 'user123';
      
      self.authenticate = function() {
        authToken = 'mock-jwt-token-' + Date.now();
        $window.sessionStorage.setItem('authToken', authToken);
        $window.sessionStorage.setItem('userId', userId);
      };
      
      self.isAuthenticated = function() {
        if (!authToken) {
          authToken = $window.sessionStorage.getItem('authToken');
        }
        return !!authToken;
      };
      
      self.getToken = function() {
        return authToken || $window.sessionStorage.getItem('authToken');
      };
      
      self.getUserId = function() {
        return userId || $window.sessionStorage.getItem('userId');
      };
      
      self.logout = function() {
        authToken = null;
        $window.sessionStorage.removeItem('authToken');
        $window.sessionStorage.removeItem('userId');
      };
    }]);
})();