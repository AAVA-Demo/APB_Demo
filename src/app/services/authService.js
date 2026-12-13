(function() {
  'use strict';
  angular.module('creditCardApp').service('authService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    self.setToken = function(token) {
      $window.localStorage.setItem('authToken', token);
    };
    self.clearToken = function() {
      $window.localStorage.removeItem('authToken');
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
    if (!self.isAuthenticated()) {
      self.setToken('mock-jwt-token-' + Date.now());
    }
  }]);
})();