(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$window', '$q', function($window, $q) {
      var self = this;
      self.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
      };
      self.validateToken = function() {
        var deferred = $q.defer();
        var token = self.getToken();
        if (token) {
          deferred.resolve(true);
        } else {
          deferred.reject('No valid token');
        }
        return deferred.promise;
      };
      self.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      self.clearToken = function() {
        $window.localStorage.removeItem('authToken');
      };
    }]);
})();