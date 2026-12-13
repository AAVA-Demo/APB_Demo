(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', [function() {
    var token = 'demo-token-12345';
    var userId = 'user-001';
    this.getToken = function() {
      return token;
    };
    this.getUserId = function() {
      return userId;
    };
    this.isAuthenticated = function() {
      return !!token;
    };
  }]);
})();