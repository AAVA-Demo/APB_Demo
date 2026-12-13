(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.validateSession = function() {
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        return $q.reject('No auth token');
      }
      return $http.get('/api/auth/validate', {
        headers: { 'Authorization': 'Bearer ' + token }
      }).then(function(response) {
        return response.data;
      });
    };
    self.getUserContext = function() {
      return $http.get('/api/auth/user').then(function(response) {
        return response.data;
      });
    };
  }]);
})();