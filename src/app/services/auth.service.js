(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      const TOKEN_KEY = 'auth_token';
      return {
        getToken: function() {
          return $window.localStorage.getItem(TOKEN_KEY);
        },
        setToken: function(token) {
          $window.localStorage.setItem(TOKEN_KEY, token);
        },
        removeToken: function() {
          $window.localStorage.removeItem(TOKEN_KEY);
        },
        isAuthenticated: function() {
          return !!this.getToken();
        },
        validateSession: function() {
          const deferred = $q.defer();
          if (this.isAuthenticated()) {
            deferred.resolve(true);
          } else {
            deferred.reject(false);
          }
          return deferred.promise;
        }
      };
    }]);
})();