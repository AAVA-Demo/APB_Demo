angular.module('creditCardApp')
  .service('AuthService', ['$window', '$q', function($window, $q) {
    var currentUser = { userId: 'user123', token: 'mock-jwt-token' };
    this.getUserId = function() {
      return currentUser.userId;
    };
    this.getToken = function() {
      return currentUser.token;
    };
    this.isAuthenticated = function() {
      return !!currentUser.token;
    };
  }]);