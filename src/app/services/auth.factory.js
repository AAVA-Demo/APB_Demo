(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthFactory', ['$window', '$http', function($window, $http) {
      var factory = {};
      factory.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-token-12345';
      };
      factory.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
        $http.defaults.headers.common['Authorization'] = 'Bearer ' + token;
      };
      factory.clearToken = function() {
        $window.localStorage.removeItem('authToken');
        delete $http.defaults.headers.common['Authorization'];
      };
      factory.isAuthenticated = function() {
        return !!factory.getToken();
      };
      return factory;
    }]);
})();