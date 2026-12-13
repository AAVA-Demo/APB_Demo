(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    const TOKEN_KEY = 'auth_token';
    this.validateSession = () => {
      const token = $window.localStorage.getItem(TOKEN_KEY);
      if (!token) return $q.reject('No token found');
      return $http.get('/api/auth/validate', { headers: { 'Authorization': 'Bearer ' + token } })
        .then(res => res.data)
        .catch(err => $q.reject(err));
    };
    this.getToken = () => $window.localStorage.getItem(TOKEN_KEY);
    this.setToken = (token) => $window.localStorage.setItem(TOKEN_KEY, token);
    this.clearToken = () => $window.localStorage.removeItem(TOKEN_KEY);
  }]);
})();