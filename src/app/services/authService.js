(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('authService', ['$http', '$q', '$window', 'API_CONFIG', function($http, $q, $window, API_CONFIG) {
      var service = {
        validateSession: validateSession,
        getAuthToken: getAuthToken
      };
      return service;
      function validateSession() {
        var deferred = $q.defer();
        var token = $window.sessionStorage.getItem('authToken');
        if (token) {
          deferred.resolve(true);
        } else {
          var mockToken = 'mock-jwt-token-' + Date.now();
          $window.sessionStorage.setItem('authToken', mockToken);
          deferred.resolve(true);
        }
        return deferred.promise;
      }
      function getAuthToken() {
        return $window.sessionStorage.getItem('authToken');
      }
    }]);
})();