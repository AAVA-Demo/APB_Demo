(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', 'localStorageService', AuthService]);
  function AuthService($http, $window, $q, localStorageService) {
    const TOKEN_KEY = 'authToken';
    const USER_KEY = 'currentUser';
    this.login = function(credentials) {
      return $http.post('/api/auth/login', credentials).then(function(response) {
        const token = response.data.token;
        const user = response.data.user;
        localStorageService.set(TOKEN_KEY, token);
        localStorageService.set(USER_KEY, user);
        return user;
      });
    };
    this.logout = function() {
      localStorageService.remove(TOKEN_KEY);
      localStorageService.remove(USER_KEY);
      $window.location.href = '#/login';
    };
    this.getToken = function() {
      return localStorageService.get(TOKEN_KEY);
    };
    this.getCurrentUser = function() {
      return localStorageService.get(USER_KEY);
    };
    this.isAuthenticated = function() {
      return !!this.getToken();
    };
    this.refreshToken = function() {
      return $http.post('/api/auth/refresh').then(function(response) {
        const token = response.data.token;
        localStorageService.set(TOKEN_KEY, token);
        return token;
      });
    };
  }
})();