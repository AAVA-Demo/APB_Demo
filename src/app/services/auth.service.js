(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$window', '$q'];
  function AuthService($window, $q) {
    var TOKEN_KEY = 'cc_auth_token';
    this.getAuthToken = function() {
      var token = $window.localStorage.getItem(TOKEN_KEY);
      if (!token) {
        token = 'demo_jwt_token_' + Date.now();
        $window.localStorage.setItem(TOKEN_KEY, token);
      }
      return token;
    };
    this.setAuthToken = function(token) {
      $window.localStorage.setItem(TOKEN_KEY, token);
    };
    this.clearAuthToken = function() {
      $window.localStorage.removeItem(TOKEN_KEY);
    };
    this.isAuthenticated = function() {
      return !!this.getAuthToken();
    };
  }
})();