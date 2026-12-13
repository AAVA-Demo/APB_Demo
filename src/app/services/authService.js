(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', '$http', function($window, $http) {
    var self = this;
    self.getToken = function() {
      return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
    };
    self.setToken = function(token) {
      $window.localStorage.setItem('authToken', token);
    };
    self.clearToken = function() {
      $window.localStorage.removeItem('authToken');
    };
    self.getAuthHeaders = function() {
      return {
        'Authorization': 'Bearer ' + self.getToken(),
        'Content-Type': 'application/json'
      };
    };
  }]);
})();