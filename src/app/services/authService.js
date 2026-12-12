(function() {
  'use strict';
  angular.module('creditCardApp').factory('AuthService', ['$http', '$q', '$window', function($http, $q, $window) {
    const service = {
      validateSession: validateSession,
      getToken: getToken
    };
    function validateSession() {
      const deferred = $q.defer();
      const token = $window.sessionStorage.getItem('authToken');
      if (token) {
        deferred.resolve(true);
      } else {
        const mockToken = 'mock-jwt-token-' + Date.now();
        $window.sessionStorage.setItem('authToken', mockToken);
        deferred.resolve(true);
      }
      return deferred.promise;
    }
    function getToken() {
      return $window.sessionStorage.getItem('authToken');
    }
    return service;
  }]);
})();