(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', function($http, $window) {
    const TOKEN_KEY = 'auth_token';
    this.isAuthenticated = function() {
      return !!$window.localStorage.getItem(TOKEN_KEY);
    };
    this.getToken = function() {
      return $window.localStorage.getItem(TOKEN_KEY);
    };
    this.setToken = function(token) {
      $window.localStorage.setItem(TOKEN_KEY, token);
    };
    this.clearToken = function() {
      $window.localStorage.removeItem(TOKEN_KEY);
    };
    this.validateSession = function() {
      return $http.get('/api/auth/validate', {
        headers: { 'Authorization': 'Bearer ' + this.getToken() }
      });
    };
  }]);
})();