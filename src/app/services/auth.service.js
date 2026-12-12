(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$q', function($http, $q) {
    var currentUser = { userId: 'user123', name: 'John Doe', token: 'mock-jwt-token' };
    this.validateSession = function() {
      var deferred = $q.defer();
      if (currentUser && currentUser.token) {
        deferred.resolve({ authenticated: true, user: currentUser });
      } else {
        deferred.reject({ authenticated: false });
      }
      return deferred.promise;
    };
    this.getCurrentUser = function() {
      return currentUser;
    };
    this.getAuthToken = function() {
      return currentUser ? currentUser.token : null;
    };
  }]);
})();