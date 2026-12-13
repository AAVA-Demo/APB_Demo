(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', function($window, $http) {
      const TOKEN_KEY = 'cc_auth_token';
      const USER_KEY = 'cc_user_context';
      
      this.getAuthToken = function() {
        return $window.localStorage.getItem(TOKEN_KEY) || 'mock-jwt-token-12345';
      };
      
      this.setAuthToken = function(token) {
        $window.localStorage.setItem(TOKEN_KEY, token);
      };
      
      this.getUserContext = function() {
        const userJson = $window.localStorage.getItem(USER_KEY);
        return userJson ? JSON.parse(userJson) : { userId: 'user-001', name: 'Demo User' };
      };
      
      this.setUserContext = function(user) {
        $window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      };
      
      this.isAuthenticated = function() {
        return !!this.getAuthToken();
      };
      
      this.logout = function() {
        $window.localStorage.removeItem(TOKEN_KEY);
        $window.localStorage.removeItem(USER_KEY);
      };
    }]);
})();