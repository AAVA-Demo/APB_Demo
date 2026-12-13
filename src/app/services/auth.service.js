(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      self.isAuthenticated = function() {
        var token = $window.localStorage.getItem('authToken');
        return !!token;
      };
      self.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
      self.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      self.clearToken = function() {
        $window.localStorage.removeItem('authToken');
      };
      self.getUserId = function() {
        var token = self.getToken();
        if (!token) return null;
        try {
          var payload = JSON.parse(atob(token.split('.')[1]));
          return payload.userId || 'user123';
        } catch (e) {
          return 'user123';
        }
      };
    }]);
})();