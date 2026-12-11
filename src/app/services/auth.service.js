(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', 'API_CONFIG', function($http, $window, API_CONFIG) {
      var self = this;
      self.authToken = null;
      self.userId = 'user123';
      self.validateSession = function() {
        var token = $window.sessionStorage.getItem('authToken');
        if (!token) {
          token = 'mock-token-' + Date.now();
          $window.sessionStorage.setItem('authToken', token);
        }
        self.authToken = token;
        return token;
      };
      self.getAuthToken = function() {
        return self.authToken || self.validateSession();
      };
      self.getUserId = function() {
        return self.userId;
      };
    }]);
})();