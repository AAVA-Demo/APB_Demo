(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.validateToken = function() {
      var token = $window.localStorage.getItem('authToken');
      if (!token) {
        return $q.reject('No token found');
      }
      return $http.post('/api/auth/validate', { token: token }).then(function(response) {
        return response.data;
      });
    };
    self.getUserId = function() {
      return $window.localStorage.getItem('userId') || 'user123';
    };
    self.getToken = function() {
      return $window.localStorage.getItem('authToken') || 'mock-jwt-token';
    };
  }]);
})();