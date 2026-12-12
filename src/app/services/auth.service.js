(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$window', function($window) {
      var vm = this;
      vm.getUserId = function() {
        var userId = $window.localStorage.getItem('userId');
        return userId || 'user123';
      };
      vm.getToken = function() {
        var token = $window.localStorage.getItem('authToken');
        return token || 'demo-token-12345';
      };
      vm.isAuthenticated = function() {
        return !!vm.getToken();
      };
    }]);
})();