(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.validateUser = function() {
      var deferred = $q.defer();
      var token = $window.localStorage.getItem('authToken');
      if (token) {
        deferred.resolve(token);
      } else {
        var mockToken = 'mock-token-' + Date.now();
        $window.localStorage.setItem('authToken', mockToken);
        $window.localStorage.setItem('userId', 'user123');
        deferred.resolve(mockToken);
      }
      return deferred.promise;
    };
    self.getUserId = function() {
      return $window.localStorage.getItem('userId') || 'user123';
    };
    self.logout = function() {
      $window.localStorage.removeItem('authToken');
      $window.localStorage.removeItem('userId');
    };
  }]);
})();