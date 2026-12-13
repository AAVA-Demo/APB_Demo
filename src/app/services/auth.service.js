(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.isAuthenticated = function() {
      var token = $window.localStorage.getItem('authToken');
      if (token) {
        return $q.resolve({ authenticated: true, userId: $window.localStorage.getItem('userId') || 'user123' });
      }
      return $q.reject({ authenticated: false });
    };
    self.login = function(credentials) {
      return $http.post('/api/auth/login', credentials).then(function(response) {
        $window.localStorage.setItem('authToken', response.data.token);
        $window.localStorage.setItem('userId', response.data.userId);
        return response.data;
      });
    };
    self.logout = function() {
      $window.localStorage.removeItem('authToken');
      $window.localStorage.removeItem('userId');
    };
    if (!$window.localStorage.getItem('authToken')) {
      $window.localStorage.setItem('authToken', 'mock-token-12345');
      $window.localStorage.setItem('userId', 'user123');
    }
  }]);
})();