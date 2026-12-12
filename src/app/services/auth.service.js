(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', '$http', function($window, $http) {
    const TOKEN_KEY = 'cc_auth_token';
    this.authenticate = function() {
      let token = $window.sessionStorage.getItem(TOKEN_KEY);
      if (!token) {
        token = 'mock_jwt_token_' + Date.now();
        $window.sessionStorage.setItem(TOKEN_KEY, token);
      }
      return token;
    };
    this.getToken = function() {
      return $window.sessionStorage.getItem(TOKEN_KEY) || this.authenticate();
    };
    this.isAuthenticated = function() {
      return !!$window.sessionStorage.getItem(TOKEN_KEY);
    };
    this.logout = function() {
      $window.sessionStorage.removeItem(TOKEN_KEY);
    };
  }]);
})();