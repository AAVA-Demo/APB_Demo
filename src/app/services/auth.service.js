(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.validateSession = function() {
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        var mockToken = 'mock-jwt-token-' + Date.now();
        $window.sessionStorage.setItem('authToken', mockToken);
        return $q.resolve({ userId: 'user123', token: mockToken, expiresAt: new Date(Date.now() + 3600000) });
      }
      return $q.resolve({ userId: 'user123', token: token, expiresAt: new Date(Date.now() + 3600000) });
    };
    self.getToken = function() {
      return $window.sessionStorage.getItem('authToken');
    };
    self.getUserId = function() {
      return 'user123';
    };
  }]);
})();