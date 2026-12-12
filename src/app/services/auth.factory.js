(function() {
  'use strict';
  angular.module('creditCardApp').factory('AuthFactory', ['$window', '$http', function($window, $http) {
    var factory = {};
    factory.initialize = function() {
      var token = $window.localStorage.getItem('authToken');
      if (!token) {
        token = 'demo-token-' + Math.random().toString(36).substr(2, 9);
        $window.localStorage.setItem('authToken', token);
      }
    };
    factory.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    factory.setToken = function(token) {
      $window.localStorage.setItem('authToken', token);
    };
    factory.clearToken = function() {
      $window.localStorage.removeItem('authToken');
    };
    return factory;
  }])
  .factory('AuthInterceptor', ['AuthFactory', function(AuthFactory) {
    return {
      request: function(config) {
        var token = AuthFactory.getToken();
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