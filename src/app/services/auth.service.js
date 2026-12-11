(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      self.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
      };
      self.isAuthenticated = function() {
        return !!self.getToken();
      };
      self.validateSession = function() {
        var deferred = $q.defer();
        if (self.isAuthenticated()) {
          deferred.resolve(true);
        } else {
          deferred.reject('Not authenticated');
        }
        return deferred.promise;
      };
    }]);
})();