(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', function($http, $q) {
      this.isAuthenticated = function() {
        return !!localStorage.getItem('authToken');
      };
      this.getToken = function() {
        return localStorage.getItem('authToken');
      };
      this.setToken = function(token) {
        localStorage.setItem('authToken', token);
      };
      this.clearToken = function() {
        localStorage.removeItem('authToken');
      };
    }]);
})();