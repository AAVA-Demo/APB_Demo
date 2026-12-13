(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      const TOKEN_KEY = 'auth_token';
      const USER_KEY = 'user_id';
      this.authenticate = function() {
        const token = $window.sessionStorage.getItem(TOKEN_KEY);
        if (!token) {
          const mockToken = 'mock-jwt-token-' + Date.now();
          const mockUserId = 'user-123';
          $window.sessionStorage.setItem(TOKEN_KEY, mockToken);
          $window.sessionStorage.setItem(USER_KEY, mockUserId);
          return $q.resolve({ token: mockToken, userId: mockUserId });
        }
        return $q.resolve({ token: token, userId: $window.sessionStorage.getItem(USER_KEY) });
      };
      this.isAuthenticated = function() {
        return !!$window.sessionStorage.getItem(TOKEN_KEY);
      };
      this.getToken = function() {
        return $window.sessionStorage.getItem(TOKEN_KEY);
      };
      this.getUserId = function() {
        return $window.sessionStorage.getItem(USER_KEY);
      };
      this.logout = function() {
        $window.sessionStorage.removeItem(TOKEN_KEY);
        $window.sessionStorage.removeItem(USER_KEY);
      };
    }]);
})();