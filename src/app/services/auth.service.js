(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      var TOKEN_KEY = 'cc_auth_token';
      this.getToken = function() {
        return $window.sessionStorage.getItem(TOKEN_KEY) || 'demo-token-12345';
      };
      this.setToken = function(token) {
        $window.sessionStorage.setItem(TOKEN_KEY, token);
      };
      this.logout = function() {
        $window.sessionStorage.removeItem(TOKEN_KEY);
      };
      this.isAuthenticated = function() {
        return !!this.getToken();
      };
    }]);
})();