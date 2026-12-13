(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      const self = this;
      self.login = function(credentials) {
        return $http.post('/api/auth/login', credentials)
          .then(function(response) {
            if (response.data && response.data.token) {
              $window.localStorage.setItem('authToken', response.data.token);
              return response.data;
            }
            return $q.reject('Invalid credentials');
          });
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
      };
      self.isAuthenticated = function() {
        return !!$window.localStorage.getItem('authToken');
      };
      self.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
    }]);
})();