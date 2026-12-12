(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$http', '$window'];
  function AuthService($http, $window) {
    var vm = this;
    vm.isAuthenticated = isAuthenticated;
    vm.getToken = getToken;
    vm.setToken = setToken;
    vm.clearToken = clearToken;
    function isAuthenticated() {
      var token = $window.sessionStorage.getItem('authToken');
      return !!token;
    }
    function getToken() {
      return $window.sessionStorage.getItem('authToken');
    }
    function setToken(token) {
      $window.sessionStorage.setItem('authToken', token);
    }
    function clearToken() {
      $window.sessionStorage.removeItem('authToken');
    }
  }
})();