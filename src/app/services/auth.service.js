(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', '$q', function($window, $http, $q) {
      var self = this;
      var TOKEN_KEY = 'creditcard_auth_token';
      var USER_KEY = 'creditcard_user';
      self.getToken = function() {
        return $window.localStorage.getItem(TOKEN_KEY) || 'mock-jwt-token-12345';
      };
      self.setToken = function(token) {
        $window.localStorage.setItem(TOKEN_KEY, token);
      };
      self.getUserId = function() {
        var user = $window.localStorage.getItem(USER_KEY);
        return user ? JSON.parse(user).userId : 'user-001';
      };
      self.setUser = function(user) {
        $window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      };
      self.validateAuthentication = function() {
        var deferred = $q.defer();
        var token = self.getToken();
        if (token) {
          deferred.resolve(true);
        } else {
          deferred.reject('No authentication token found');
        }
        return deferred.promise;
      };
      self.logout = function() {
        $window.localStorage.removeItem(TOKEN_KEY);
        $window.localStorage.removeItem(USER_KEY);
      };
    }]);
})();