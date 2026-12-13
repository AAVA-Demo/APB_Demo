(function() {
  'use strict';
  angular.module('creditCard.auth', []).service('AuthService', AuthService);
  AuthService.$inject = ['$window', '$q'];
  function AuthService($window, $q) {
    const TOKEN_KEY = 'cc_auth_token';
    const USER_KEY = 'cc_user_id';
    this.isAuthenticated = function() {
      const token = $window.localStorage.getItem(TOKEN_KEY);
      return !!token;
    };
    this.getToken = function() {
      return $window.localStorage.getItem(TOKEN_KEY);
    };
    this.getUserId = function() {
      return $window.localStorage.getItem(USER_KEY) || 'user123';
    };
    this.setToken = function(token, userId) {
      $window.localStorage.setItem(TOKEN_KEY, token);
      $window.localStorage.setItem(USER_KEY, userId);
    };
    this.logout = function() {
      $window.localStorage.removeItem(TOKEN_KEY);
      $window.localStorage.removeItem(USER_KEY);
    };
    if (!this.isAuthenticated()) {
      this.setToken('mock-jwt-token-' + Date.now(), 'user123');
    }
  }
})();