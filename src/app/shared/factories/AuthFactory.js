(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthFactory', ['$window', function($window) {
      var factory = {};
      factory.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
      };
      factory.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      factory.clearToken = function() {
        $window.localStorage.removeItem('authToken');
      };
      return factory;
    }]);
})();