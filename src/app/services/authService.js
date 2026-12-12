(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      self.verifySession = function() {
        var deferred = $q.defer();
        var token = $window.localStorage.getItem('authToken');
        if (token) {
          deferred.resolve(true);
        } else {
          deferred.reject(false);
        }
        return deferred.promise;
      };
      self.isAuthenticated = function() {
        return !!$window.localStorage.getItem('authToken');
      };
      self.mockLogin = function() {
        $window.localStorage.setItem('authToken', 'mock-token-' + Date.now());
        $window.localStorage.setItem('userId', 'user-001');
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
        $window.localStorage.removeItem('userId');
      };
      self.getUserId = function() {
        return $window.localStorage.getItem('userId') || 'user-001';
      };
    }]);
})();