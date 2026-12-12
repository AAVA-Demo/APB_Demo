(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', 'TOKEN_STORAGE', 'API_CONFIG', AuthService]);
  function AuthService($http, $window, $q, TOKEN_STORAGE, API_CONFIG) {
    var self = this;
    self.validateSession = function() {
      var token = $window.localStorage.getItem(TOKEN_STORAGE.key);
      if (!token) {
        return $q.reject('No token found');
      }
      return $http.get(API_CONFIG.baseUrl + '/auth/validate')
        .then(function(response) {
          return response.data;
        })
        .catch(function() {
          $window.localStorage.removeItem(TOKEN_STORAGE.key);
          return $q.reject('Invalid token');
        });
    };
    self.isAuthenticated = function() {
      return !!$window.localStorage.getItem(TOKEN_STORAGE.key);
    };
    self.mockLogin = function() {
      $window.localStorage.setItem(TOKEN_STORAGE.key, 'mock-jwt-token-' + Date.now());
    };
    self.logout = function() {
      $window.localStorage.removeItem(TOKEN_STORAGE.key);
    };
  }
})();