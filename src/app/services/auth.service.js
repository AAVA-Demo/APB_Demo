(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', function($window, $q) {
      const TOKEN_KEY = 'jwt_token';
      const USER_KEY = 'user_id';
      this.getAuthToken = function() {
        const token = $window.localStorage.getItem(TOKEN_KEY);
        if (!token) {
          const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyMTIzIiwiaWF0IjoxNjAwMDAwMDAwfQ.mock';
          $window.localStorage.setItem(TOKEN_KEY, mockToken);
          return mockToken;
        }
        return token;
      };
      this.getUserId = function() {
        let userId = $window.localStorage.getItem(USER_KEY);
        if (!userId) {
          userId = 'user123';
          $window.localStorage.setItem(USER_KEY, userId);
        }
        return userId;
      };
      this.setAuthToken = function(token) {
        $window.localStorage.setItem(TOKEN_KEY, token);
      };
      this.clearAuth = function() {
        $window.localStorage.removeItem(TOKEN_KEY);
        $window.localStorage.removeItem(USER_KEY);
      };
    }]);
})();