(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      var self = this;
      self.validateUser = function() {
        return ApiFactory.get('/api/auth/validate');
      };
      self.setToken = function(token) {
        localStorage.setItem('authToken', token);
      };
      self.getToken = function() {
        return localStorage.getItem('authToken');
      };
      self.clearToken = function() {
        localStorage.removeItem('authToken');
      };
    }]);
})();