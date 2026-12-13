(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', function($http, $window) {
    var self = this;
    self.verifyAuthentication = function() {
      var token = $window.localStorage.getItem('authToken');
      if (!token) {
        token = 'mock-jwt-token-' + Date.now();
        $window.localStorage.setItem('authToken', token);
      }
      return { token: token, userId: 'user123' };
    };
    self.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    self.getUserId = function() {
      return 'user123';
    };
  }]);
})();