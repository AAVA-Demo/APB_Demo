(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', '$http', function($window, $http) {
    var self = this;
    self.isAuthenticated = function() {
      var token = $window.localStorage.getItem('authToken');
      return !!token;
    };
    self.login = function() {
      var mockToken = 'mock-jwt-token-' + Date.now();
      $window.localStorage.setItem('authToken', mockToken);
      $window.localStorage.setItem('userId', 'user-001');
    };
    self.logout = function() {
      $window.localStorage.removeItem('authToken');
      $window.localStorage.removeItem('userId');
    };
    self.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    self.getUserId = function() {
      return $window.localStorage.getItem('userId') || 'user-001';
    };
  }]);
})();