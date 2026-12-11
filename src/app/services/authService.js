(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', '$http', 'API_CONFIG', function($window, $http, API_CONFIG) {
    var self = this;
    self.validateSession = function() {
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        $window.location.href = '/login';
        return false;
      }
      return true;
    };
    self.getToken = function() {
      return $window.sessionStorage.getItem('authToken') || 'mock-jwt-token';
    };
    self.getUserId = function() {
      return $window.sessionStorage.getItem('userId') || 'user123';
    };
    self.logout = function() {
      $window.sessionStorage.removeItem('authToken');
      $window.sessionStorage.removeItem('userId');
      $window.location.href = '/login';
    };
  }]);
})();