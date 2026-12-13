(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', function($http, $window) {
      var vm = this;
      vm.token = null;
      vm.getToken = function() {
        if (!vm.token) {
          vm.token = $window.sessionStorage.getItem('authToken') || 'mock-jwt-token-12345';
        }
        return vm.token;
      };
      vm.setToken = function(token) {
        vm.token = token;
        $window.sessionStorage.setItem('authToken', token);
      };
      vm.clearToken = function() {
        vm.token = null;
        $window.sessionStorage.removeItem('authToken');
      };
      vm.isAuthenticated = function() {
        return !!vm.getToken();
      };
    }])
    .factory('AuthInterceptor', ['AuthService', function(AuthService) {
      return {
        request: function(config) {
          var token = AuthService.getToken();
          if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('AuthInterceptor');
    }]);
})();