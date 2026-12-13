(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$window'];
  function AuthService($window) {
    var vm = this;
    vm.getToken = function() {
      return $window.localStorage.getItem('authToken') || 'mock-token-12345';
    };
    vm.setToken = function(token) {
      $window.localStorage.setItem('authToken', token);
    };
    vm.clearToken = function() {
      $window.localStorage.removeItem('authToken');
    };
  }
})();