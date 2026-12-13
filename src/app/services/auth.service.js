(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      var authToken = null;
      var userId = 'user123';
      
      self.login = function() {
        authToken = 'mock-jwt-token-' + Date.now();
        $window.sessionStorage.setItem('authToken', authToken);
        $window.sessionStorage.setItem('userId', userId);
        return $q.resolve({token: authToken, userId: userId});
      };
      
      self.logout = function() {
        authToken = null;
        $window.sessionStorage.removeItem('authToken');
        $window.sessionStorage.removeItem('userId');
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
      
      self.validateSession = function() {
        if (self.isAuthenticated()) {
          return $q.resolve(self.getToken());
        }
        return $q.reject('No valid session');
      };
    }]);
})();