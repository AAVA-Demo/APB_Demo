(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$http', '$window', '$q'];
  function AuthService($http, $window, $q) {
    var service = {
      validateUser: validateUser,
      getUserId: getUserId,
      isAuthenticated: isAuthenticated
    };
    return service;
    function validateUser() {
      var deferred = $q.defer();
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        $window.sessionStorage.setItem('authToken', 'mock-jwt-token-' + Date.now());
        $window.sessionStorage.setItem('userId', 'user-' + Math.floor(Math.random() * 1000));
      }
      $http.get('/api/auth/validate')
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          deferred.resolve({ valid: true, userId: $window.sessionStorage.getItem('userId') });
        });
      return deferred.promise;
    }
    function getUserId() {
      return $window.sessionStorage.getItem('userId') || 'user-001';
    }
    function isAuthenticated() {
      return !!$window.sessionStorage.getItem('authToken');
    }
  }
})();