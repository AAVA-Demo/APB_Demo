(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthFactory', ['$window', '$http', AuthFactory]);
  function AuthFactory($window, $http) {
    var factory = {};
    factory.validateSession = function() {
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        $window.sessionStorage.setItem('authToken', 'mock-token-' + Date.now());
        return true;
      }
      return true;
    };
    factory.getToken = function() {
      return $window.sessionStorage.getItem('authToken');
    };
    return factory;
  }
})();