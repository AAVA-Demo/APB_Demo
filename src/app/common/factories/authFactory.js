(function() {
  'use strict';
  angular.module('creditCardApp').factory('AuthFactory', ['$http', '$window', '$q', function($http, $window, $q) {
    var API_BASE = 'https://api.creditcard.demo';
    return {
      isAuthenticated: function() {
        var token = $window.sessionStorage.getItem('authToken');
        if (token) {
          return $q.resolve(true);
        }
        return $http.get(API_BASE + '/auth/validate').then(function(response) {
          if (response.data.token) {
            $window.sessionStorage.setItem('authToken', response.data.token);
            return true;
          }
          return false;
        }).catch(function() {
          return false;
        });
      },
      getToken: function() {
        return $window.sessionStorage.getItem('authToken');
      },
      setToken: function(token) {
        $window.sessionStorage.setItem('authToken', token);
      },
      clearToken: function() {
        $window.sessionStorage.removeItem('authToken');
      }
    };
  }]);
})();