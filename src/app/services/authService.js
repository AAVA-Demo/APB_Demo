(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authService', ['$window', '$http', function($window, $http) {
      const TOKEN_KEY = 'auth_token';
      return {
        getToken: function() {
          return $window.localStorage.getItem(TOKEN_KEY) || 'mock-jwt-token-12345';
        },
        setToken: function(token) {
          $window.localStorage.setItem(TOKEN_KEY, token);
        },
        verifyCardOwnership: function(cardId) {
          return $http.get('/api/auth/verify-card/' + cardId)
            .then(function(response) { return response.data.isOwner; })
            .catch(function() { return false; });
        }
      };
    }]);
})();