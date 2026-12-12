(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$http', '$window', 'API_CONFIG'];
  function AuthService($http, $window, API_CONFIG) {
    var self = this;
    self.validateSession = function() {
      var token = $window.localStorage.getItem('authToken');
      if (!token) {
        return false;
      }
      return true;
    };
    self.setToken = function(token) {
      $window.localStorage.setItem('authToken', token);
    };
    self.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    self.clearToken = function() {
      $window.localStorage.removeItem('authToken');
    };
  }
})();