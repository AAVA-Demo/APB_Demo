(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', '$q', function($window, $http, $q) {
      var currentUser = null;
      var token = null;
      this.isAuthenticated = function() {
        return !!token;
      };
      this.getToken = function() {
        return token;
      };
      this.getUserId = function() {
        return currentUser ? currentUser.userId : 'user123';
      };
      this.mockLogin = function() {
        token = 'mock-jwt-token-' + Date.now();
        currentUser = { userId: 'user123', name: 'John Doe' };
        return $q.resolve(currentUser);
      };
      this.logout = function() {
        token = null;
        currentUser = null;
      };
      this.mockLogin();
    }]);
})();