(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthService', ['$http', '$window', 'API_CONFIG', function($http, $window, API_CONFIG) {
      var authToken = null;
      return {
        verifyAuth: function() {
          authToken = $window.localStorage.getItem('authToken');
          return authToken !== null;
        },
        getToken: function() {
          return authToken || $window.localStorage.getItem('authToken');
        },
        setToken: function(token) {
          authToken = token;
          $window.localStorage.setItem('authToken', token);
        },
        clearToken: function() {
          authToken = null;
          $window.localStorage.removeItem('authToken');
        }
      };
    }]);
})();