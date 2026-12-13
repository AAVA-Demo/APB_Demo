(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      self.validateSession = function() {
        var deferred = $q.defer();
        var token = $window.localStorage.getItem('authToken');
        if (token) {
          deferred.resolve(true);
        } else {
          $window.localStorage.setItem('authToken', 'mock-jwt-token-' + Date.now());
          deferred.resolve(true);
        }
        return deferred.promise;
      };
      self.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
    }])
    .factory('AuthInterceptor', ['$window', function($window) {
      return {
        request: function(config) {
          var token = $window.localStorage.getItem('authToken');
          if (token) {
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