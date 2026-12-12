(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', function($http, $window) {
    var self = this;
    self.isAuthenticated = function() {
      var token = $window.sessionStorage.getItem('authToken');
      return !!token;
    };
    self.getToken = function() {
      return $window.sessionStorage.getItem('authToken');
    };
    self.setToken = function(token) {
      $window.sessionStorage.setItem('authToken', token);
    };
    self.logout = function() {
      $window.sessionStorage.removeItem('authToken');
    };
  }]);
})();