(function() {
  'use strict';
  angular.module('creditCardApp')
  .service('authService', ['$window', '$location', function($window, $location) {
    const TOKEN_KEY = 'jwt_token';
    const USER_KEY = 'user_id';
    this.init = function() {
      const token = $window.localStorage.getItem(TOKEN_KEY);
      if (!token) {
        this.login('demo-user-123', 'demo-token-xyz');
      }
    };
    this.login = function(userId, token) {
      $window.localStorage.setItem(TOKEN_KEY, token);
      $window.localStorage.setItem(USER_KEY, userId);
    };
    this.logout = function() {
      $window.localStorage.removeItem(TOKEN_KEY);
      $window.localStorage.removeItem(USER_KEY);
      $location.path('/dashboard');
    };
    this.getToken = function() {
      return $window.localStorage.getItem(TOKEN_KEY);
    };
    this.getUserId = function() {
      return $window.localStorage.getItem(USER_KEY);
    };
    this.validateSession = function() {
      return !!this.getToken();
    };
  }]);
})();