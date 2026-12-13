(function() {
  'use strict';
  angular.module('creditCardApp').service('authService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.validateSession = function() {
      var deferred = $q.defer();
      var token = $window.sessionStorage.getItem('jwtToken');
      if (!token) {
        token = 'mock-jwt-token-' + Date.now();
        $window.sessionStorage.setItem('jwtToken', token);
      }
      deferred.resolve(token);
      return deferred.promise;
    };
    self.getToken = function() {
      return $window.sessionStorage.getItem('jwtToken') || 'mock-jwt-token';
    };
  }]);
  authService.$inject = ['$http', '$window', '$q'];
})();