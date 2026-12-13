(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      self.validateSession = function() {
        var token = $window.localStorage.getItem('authToken');
        if (!token) {
          token = 'mock-jwt-token-' + Date.now();
          $window.localStorage.setItem('authToken', token);
        }
        return $q.resolve({ valid: true, token: token });
      };
      self.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
      };
    }]);
})();