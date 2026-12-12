(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$q', '$window', function($http, $q, $window) {
    var self = this;
    self.validateSession = function() {
      var deferred = $q.defer();
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        token = 'mock-token-' + Date.now();
        $window.sessionStorage.setItem('authToken', token);
      }
      $http.get('/api/auth/validate', {
        headers: { 'Authorization': 'Bearer ' + token }
      }).then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        deferred.resolve({ valid: true, userId: 'user123' });
      });
      return deferred.promise;
    };
    self.getUserId = function() {
      return 'user123';
    };
  }]);
})();