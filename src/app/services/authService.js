(function() {
  'use strict';
  angular.module('creditCardApp').service('authService', AuthService);
  AuthService.$inject = ['$http', '$window', '$q'];
  function AuthService($http, $window, $q) {
    var vm = this;
    vm.checkAuthentication = checkAuthentication;
    vm.getToken = getToken;
    vm.setToken = setToken;
    function checkAuthentication() {
      var token = $window.localStorage.getItem('authToken');
      if (token) {
        return $q.resolve(true);
      }
      return $q.reject('Not authenticated');
    }
    function getToken() {
      return $window.localStorage.getItem('authToken') || 'mock-jwt-token';
    }
    function setToken(token) {
      $window.localStorage.setItem('authToken', token);
    }
  }
})();