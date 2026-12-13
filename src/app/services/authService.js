(function() {
  'use strict';
  angular.module('creditCardApp').factory('authService', ['$window', '$q', function($window, $q) {
    const TOKEN_KEY = 'auth_token';
    return {
      getAuthToken: function() {
        const token = $window.localStorage.getItem(TOKEN_KEY);
        if (token) {
          return $q.resolve(token);
        }
        const mockToken = 'mock-jwt-token-' + Date.now();
        $window.localStorage.setItem(TOKEN_KEY, mockToken);
        return $q.resolve(mockToken);
      },
      setAuthToken: function(token) {
        $window.localStorage.setItem(TOKEN_KEY, token);
      },
      clearAuthToken: function() {
        $window.localStorage.removeItem(TOKEN_KEY);
      }
    };
  }]);
})();