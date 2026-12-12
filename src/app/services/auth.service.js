(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$http', '$window', '$q'];
  function AuthService($http, $window, $q) {
    const service = {
      validateSession: validateSession,
      getToken: getToken,
      setToken: setToken
    };
    return service;
    function validateSession() {
      const token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        return $q.reject('No token found');
      }
      return $http.get('/api/auth/validate').then(function(response) {
        return response.data;
      }).catch(function() {
        $window.sessionStorage.removeItem('authToken');
        return $q.reject('Session invalid');
      });
    }
    function getToken() {
      return $window.sessionStorage.getItem('authToken');
    }
    function setToken(token) {
      $window.sessionStorage.setItem('authToken', token);
    }
  }
})();