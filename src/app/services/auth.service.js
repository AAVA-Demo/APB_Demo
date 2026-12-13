(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    const self = this;
    self.validateSession = function() {
      const deferred = $q.defer();
      const token = $window.localStorage.getItem('authToken');
      const expiresAt = $window.localStorage.getItem('expiresAt');
      if (token && expiresAt && new Date(expiresAt) > new Date()) {
        deferred.resolve({ isAuthenticated: true, token: token });
      } else {
        $window.localStorage.removeItem('authToken');
        $window.localStorage.removeItem('expiresAt');
        deferred.reject({ isAuthenticated: false });
      }
      return deferred.promise;
    };
    self.login = function(credentials) {
      return $http.post('/api/auth/login', credentials).then(function(response) {
        $window.localStorage.setItem('authToken', response.data.token);
        $window.localStorage.setItem('expiresAt', response.data.expiresAt);
        return response.data;
      });
    };
    self.logout = function() {
      $window.localStorage.removeItem('authToken');
      $window.localStorage.removeItem('expiresAt');
    };
  }]);
})();