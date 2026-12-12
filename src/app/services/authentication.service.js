(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthenticationService', AuthenticationService);
  AuthenticationService.$inject = ['$http', '$window', '$q'];
  function AuthenticationService($http, $window, $q) {
    this.verifyUser = function() {
      var token = $window.localStorage.getItem('authToken');
      if (!token) {
        return $q.reject('No authentication token found');
      }
      return $q.resolve({userId: 'user123', authenticated: true});
    };
    this.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
  }
})();