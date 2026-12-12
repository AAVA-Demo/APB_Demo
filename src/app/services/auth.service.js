(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', function($http, $window) {
      var self = this;
      self.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
      };
      self.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
      };
      self.getUserId = function() {
        return 'user-001';
      };
    }]);
})();