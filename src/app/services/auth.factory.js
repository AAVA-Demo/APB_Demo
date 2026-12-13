(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthFactory', ['$window', '$http', '$q', function($window, $http, $q) {
      return {
        getUserToken: function() {
          return $window.sessionStorage.getItem('authToken') || 'mock-jwt-token';
        },
        setUserToken: function(token) {
          $window.sessionStorage.setItem('authToken', token);
        },
        clearUserToken: function() {
          $window.sessionStorage.removeItem('authToken');
        },
        isAuthenticated: function() {
          return !!this.getUserToken();
        }
      };
    }]);
})();