(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', 'API_CONFIG', AuthService]);

  function AuthService($http, $window, $q, API_CONFIG) {
    var self = this;
    var TOKEN_KEY = 'auth_token';

    self.validateSession = function() {
      var token = $window.sessionStorage.getItem(TOKEN_KEY);
      if (!token) {
        return $q.reject('No token found');
      }
      return $http.get(API_CONFIG.baseUrl + '/api/auth/validate', {
        headers: { 'Authorization': 'Bearer ' + token },
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        return response.data.sessionValid ? $q.resolve(true) : $q.reject('Invalid session');
      }).catch(function(error) {
        return $q.reject(error);
      });
    };

    self.getToken = function() {
      return $window.sessionStorage.getItem(TOKEN_KEY);
    };

    self.setToken = function(token) {
      $window.sessionStorage.setItem(TOKEN_KEY, token);
    };

    self.logout = function() {
      $window.sessionStorage.removeItem(TOKEN_KEY);
    };
  }
})();