(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', function($window, $q) {
      this.getCurrentUser = function() {
        var deferred = $q.defer();
        var userId = $window.sessionStorage.getItem('userId') || 'user123';
        if (!$window.sessionStorage.getItem('userId')) {
          $window.sessionStorage.setItem('userId', userId);
        }
        deferred.resolve(userId);
        return deferred.promise;
      };
      this.validateSession = function() {
        var token = $window.sessionStorage.getItem('authToken') || 'mock-token-' + Date.now();
        if (!$window.sessionStorage.getItem('authToken')) {
          $window.sessionStorage.setItem('authToken', token);
        }
        return !!token;
      };
    }]);
})();