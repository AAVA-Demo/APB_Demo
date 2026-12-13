(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$window', '$q', function($window, $q) {
      var mockToken = 'mock-jwt-token-' + Date.now();
      var mockUserId = 'user-12345';
      this.getToken = function() {
        return $q.resolve(mockToken);
      };
      this.getCurrentUserId = function() {
        return $q.resolve(mockUserId);
      };
      this.isAuthenticated = function() {
        return true;
      };
    }]);
})();