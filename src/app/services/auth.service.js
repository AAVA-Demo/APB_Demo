(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', 'API_ENDPOINTS', function($http, $window, API_ENDPOINTS) {
      const TOKEN_KEY = 'auth_token';
      this.getToken = function() {
        return $window.localStorage.getItem(TOKEN_KEY);
      };
      this.setToken = function(token) {
        $window.localStorage.setItem(TOKEN_KEY, token);
      };
      this.removeToken = function() {
        $window.localStorage.removeItem(TOKEN_KEY);
      };
      this.isAuthenticated = function() {
        return !!this.getToken();
      };
      this.login = function(credentials) {
        return $http.post(API_ENDPOINTS.AUTH + '/login', credentials)
          .then(response => {
            if (response.data.token) {
              this.setToken(response.data.token);
            }
            return response.data;
          });
      };
      this.logout = function() {
        this.removeToken();
      };
    }]);
})();