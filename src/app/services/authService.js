(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$http', '$window', '$q', authService]);
  function authService($http, $window, $q) {
    const TOKEN_KEY = 'authToken';
    this.validateSession = () => {
      const token = $window.sessionStorage.getItem(TOKEN_KEY);
      return !!token;
    };
    this.getToken = () => {
      return $window.sessionStorage.getItem(TOKEN_KEY);
    };
    this.setToken = (token) => {
      $window.sessionStorage.setItem(TOKEN_KEY, token);
    };
    this.clearToken = () => {
      $window.sessionStorage.removeItem(TOKEN_KEY);
    };
    this.login = (credentials) => {
      return $http.post('/api/auth/login', credentials).then(response => {
        if (response.data && response.data.token) {
          this.setToken(response.data.token);
          return response.data;
        }
        return $q.reject('Invalid credentials');
      });
    };
    this.logout = () => {
      this.clearToken();
    };
  }
})();