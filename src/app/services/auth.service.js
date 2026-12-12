angular.module('creditCardApp').service('AuthService', ['$window', '$q', '$http', function($window, $q, $http) {
  var TOKEN_KEY = 'authToken';

  this.getToken = function() {
    return $window.sessionStorage.getItem(TOKEN_KEY) || 'mock-jwt-token';
  };

  this.setToken = function(token) {
    $window.sessionStorage.setItem(TOKEN_KEY, token);
  };

  this.validateToken = function() {
    var token = this.getToken();
    if (!token) {
      return $q.reject('No token found');
    }
    return $q.resolve(true);
  };

  this.clearToken = function() {
    $window.sessionStorage.removeItem(TOKEN_KEY);
  };
}]);