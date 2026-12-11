(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', function($window, $q) {
      var self = this;
      self.currentUser = null;
      self.init = function() {
        var token = $window.localStorage.getItem('authToken');
        if (token) {
          self.currentUser = {
            userId: 'user123',
            username: 'demo_user',
            email: 'user@example.com',
            authToken: token
          };
        } else {
          var mockToken = 'mock-jwt-token-' + Date.now();
          $window.localStorage.setItem('authToken', mockToken);
          self.currentUser = {
            userId: 'user123',
            username: 'demo_user',
            email: 'user@example.com',
            authToken: mockToken
          };
        }
      };
      self.isAuthenticated = function() {
        return !!self.currentUser && !!self.currentUser.authToken;
      };
      self.getToken = function() {
        return self.currentUser ? self.currentUser.authToken : null;
      };
      self.getUserId = function() {
        return self.currentUser ? self.currentUser.userId : null;
      };
    }]);
})();