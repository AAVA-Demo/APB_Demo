(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$location', 'API_CONFIG', AuthService]);
  function AuthService($http, $window, $location, API_CONFIG) {
    var self = this;
    self.validateSession = function() {
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        token = 'demo-token-' + Date.now();
        $window.sessionStorage.setItem('authToken', token);
      }
      return !!token;
    };
    self.logout = function() {
      $window.sessionStorage.removeItem('authToken');
      $location.path('/login');
    };
    self.getToken = function() {
      return $window.sessionStorage.getItem('authToken');
    };
  }
})();