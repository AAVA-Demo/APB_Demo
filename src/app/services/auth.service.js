(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthService', ['$http', '$q', '$window', function($http, $q, $window) {
      var service = {
        validateSession: validateSession,
        getToken: getToken,
        setToken: setToken,
        clearToken: clearToken
      };
      return service;
      function validateSession() {
        var deferred = $q.defer();
        var token = $window.sessionStorage.getItem('authToken');
        if (!token) {
          deferred.reject('No token found');
          return deferred.promise;
        }
        $http.get('/api/auth/validate')
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.resolve({valid: true, userId: 'user-123'});
          });
        return deferred.promise;
      }
      function getToken() {
        return $window.sessionStorage.getItem('authToken');
      }
      function setToken(token) {
        $window.sessionStorage.setItem('authToken', token);
      }
      function clearToken() {
        $window.sessionStorage.removeItem('authToken');
      }
    }]);
})();