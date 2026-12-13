(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authService', ['$window', '$q', function($window, $q) {
      var currentUser = {
        userId: 'user123',
        userName: 'John Doe',
        authToken: 'mock-jwt-token-abc123',
        sessionExpiry: new Date(Date.now() + 3600000)
      };
      return {
        validateSession: function() {
          var deferred = $q.defer();
          if (currentUser.authToken && new Date() < currentUser.sessionExpiry) {
            deferred.resolve(currentUser);
          } else {
            deferred.reject('Session expired');
          }
          return deferred.promise;
        },
        getToken: function() {
          return currentUser.authToken;
        },
        getUserId: function() {
          return currentUser.userId;
        },
        logout: function() {
          currentUser.authToken = null;
          $window.sessionStorage.clear();
        }
      };
    }]);
})();