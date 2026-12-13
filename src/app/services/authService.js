(function() {
  'use strict';
  angular.module('creditCardApp').service('authService', ['$http', '$window', '$q', function($http, $window, $q) {
    const TOKEN_KEY = 'auth_token';
    const USER_KEY = 'user_id';
    this.validateSession = function() {
      const deferred = $q.defer();
      const token = $window.sessionStorage.getItem(TOKEN_KEY);
      if (token) {
        deferred.resolve({ valid: true, token: token });
      } else {
        const mockToken = 'mock_token_' + Date.now();
        const mockUserId = 'user_123';
        $window.sessionStorage.setItem(TOKEN_KEY, mockToken);
        $window.sessionStorage.setItem(USER_KEY, mockUserId);
        deferred.resolve({ valid: true, token: mockToken });
      }
      return deferred.promise;
    };
    this.getToken = function() {
      return $window.sessionStorage.getItem(TOKEN_KEY);
    };
    this.getUserId = function() {
      let userId = $window.sessionStorage.getItem(USER_KEY);
      if (!userId) {
        userId = 'user_123';
        $window.sessionStorage.setItem(USER_KEY, userId);
      }
      return userId;
    };
    this.logout = function() {
      $window.sessionStorage.removeItem(TOKEN_KEY);
      $window.sessionStorage.removeItem(USER_KEY);
    };
  }]);
})();