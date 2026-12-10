(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', '$http', function($window, $http) {
    const self = this;
    self.getToken = function() {
      return $window.sessionStorage.getItem('authToken') || 'demo-token-12345';
    };
    self.setToken = function(token) {
      $window.sessionStorage.setItem('authToken', token);
    };
    self.isAuthenticated = function() {
      return !!self.getToken();
    };
    self.logout = function() {
      $window.sessionStorage.removeItem('authToken');
    };
  }]);
  angular.module('creditCardApp').factory('AuthInterceptor', ['AuthService', function(AuthService) {
    return {
      request: function(config) {
        const token = AuthService.getToken();
        if (token && config.url.indexOf('/api/') !== -1) {
          config.headers.Authorization = 'Bearer ' + token;
        }
        return config;
      }
    };
  }]);
  angular.module('creditCardApp').config(['$httpProvider', function($httpProvider) {
    $httpProvider.interceptors.push('AuthInterceptor');
  }]);
})();