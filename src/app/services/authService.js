(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$http', '$window', function($http, $window) {
      this.isAuthenticated = function() {
        return !!$window.localStorage.getItem('authToken');
      };
      this.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
      this.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      this.logout = function() {
        $window.localStorage.removeItem('authToken');
        $window.location.href = '/login';
      };
      this.validateSession = function() {
        return $http.get('/api/auth/validate');
      };
    }]);
})();