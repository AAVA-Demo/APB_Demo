(function() {
  'use strict';
  angular.module('creditCardApp').service('authService', ['$http', '$q', function($http, $q) {
    var token = 'mock-jwt-token-12345';
    this.verifyUser = function() {
      var deferred = $q.defer();
      $http.get('/api/auth/verify', { headers: { 'Authorization': 'Bearer ' + token } })
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          deferred.resolve({ valid: true, userId: 'user123' });
        });
      return deferred.promise;
    };
    this.getToken = function() {
      return token;
    };
  }]);
})();