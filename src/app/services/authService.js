(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$window', '$q', function($window, $q) {
      const TOKEN_KEY = 'auth_token';
      const USER_KEY = 'user_id';
      this.validateSession = function() {
        const deferred = $q.defer();
        const token = $window.localStorage.getItem(TOKEN_KEY);
        if (token) {
          deferred.resolve(true);
        } else {
          const mockToken = 'mock_jwt_token_' + Date.now();
          $window.localStorage.setItem(TOKEN_KEY, mockToken);
          $window.localStorage.setItem(USER_KEY, 'user123');
          deferred.resolve(true);
        }
        return deferred.promise;
      };
      this.getToken = function() {
        return $window.localStorage.getItem(TOKEN_KEY);
      };
      this.getUserId = function() {
        return $window.localStorage.getItem(USER_KEY) || 'user123';
      };
      this.logout = function() {
        $window.localStorage.removeItem(TOKEN_KEY);
        $window.localStorage.removeItem(USER_KEY);
      };
    }]);
})();