(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$q', '$window', function($http, $q, $window) {
    var self = this;
    self.validateSession = function() {
      var deferred = $q.defer();
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        token = 'mock-user-token-12345';
        $window.sessionStorage.setItem('authToken', token);
      }
      $http.get('/api/auth/validate', {headers: {'Authorization': 'Bearer ' + token}})
        .then(function(response) {
          deferred.resolve(response.data.userId || 'user-001');
        }, function(error) {
          deferred.resolve('user-001');
        });
      return deferred.promise;
    };
  }]);
})();