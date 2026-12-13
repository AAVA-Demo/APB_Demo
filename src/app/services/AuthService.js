(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', AuthService]);
  function AuthService($window, $q) {
    var self = this;
    self.validateSession = function() {
      var deferred = $q.defer();
      var token = $window.localStorage.getItem('authToken');
      if (token) {
        deferred.resolve(true);
      } else {
        $window.localStorage.setItem('authToken', 'mock-token-' + Date.now());
        deferred.resolve(true);
      }
      return deferred.promise;
    };
    self.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    self.logout = function() {
      $window.localStorage.removeItem('authToken');
    };
  }
})();