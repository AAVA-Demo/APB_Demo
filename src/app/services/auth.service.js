(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', function($window, $q) {
      var self = this;
      var currentUser = {
        userId: 'user123',
        token: 'mock-jwt-token-' + Date.now()
      };
      self.getCurrentUser = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(currentUser);
        }, 50);
        return deferred.promise;
      };
      self.getToken = function() {
        return currentUser.token;
      };
      self.isAuthenticated = function() {
        return !!currentUser.userId;
      };
    }]);
})();