(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', '$window', AuthService]);
  function AuthService($http, $q, $window) {
    var service = {
      getAuthToken: getAuthToken,
      setAuthToken: setAuthToken
    };
    return service;
    function getAuthToken() {
      return $window.localStorage.getItem('authToken') || 'mock-token-12345';
    }
    function setAuthToken(token) {
      $window.localStorage.setItem('authToken', token);
    }
  }
})();