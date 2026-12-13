(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', function($window, $q) {
      var self = this;
      self.validateSession = function() {
        var deferred = $q.defer();
        var token = $window.localStorage.getItem('authToken');
        if (token) {
          deferred.resolve(token);
        } else {
          var mockToken = 'mock-jwt-token-' + Date.now();
          $window.localStorage.setItem('authToken', mockToken);
          deferred.resolve(mockToken);
        }
        return deferred.promise;
      };
      self.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
    }]);
})();