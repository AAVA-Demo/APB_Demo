(function() {
  'use strict';
  angular.module('creditCardApp').factory('AuthService', AuthService);
  AuthService.$inject = ['$http', '$window', '$q'];
  function AuthService($http, $window, $q) {
    var service = {
      getToken: getToken,
      setToken: setToken,
      isAuthenticated: isAuthenticated,
      validateToken: validateToken
    };
    return service;
    function getToken() {
      return $window.localStorage.getItem('authToken') || 'mock-token-12345';
    }
    function setToken(token) {
      $window.localStorage.setItem('authToken', token);
    }
    function isAuthenticated() {
      return !!getToken();
    }
    function validateToken() {
      var deferred = $q.defer();
      if (isAuthenticated()) {
        deferred.resolve(true);
      } else {
        deferred.reject(false);
      }
      return deferred.promise;
    }
  }
})();