(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', AuthService);
  AuthService.$inject = ['$http', '$window', '$q'];
  function AuthService($http, $window, $q) {
    var service = {
      getToken: getToken,
      setToken: setToken,
      validateSession: validateSession
    };
    return service;
    function getToken() {
      return $window.localStorage.getItem('authToken');
    }
    function setToken(token) {
      $window.localStorage.setItem('authToken', token);
    }
    function validateSession() {
      var token = getToken();
      if (!token) {
        return $q.reject('No token found');
      }
      return $http.get('/api/auth/validate')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();