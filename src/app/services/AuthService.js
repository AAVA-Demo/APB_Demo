(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var currentUser = { userId: 'user123', token: 'mock-jwt-token' };
    this.getCurrentUserId = function() {
      return currentUser.userId;
    };
    this.getAuthToken = function() {
      return currentUser.token;
    };
    this.isAuthenticated = function() {
      return !!currentUser.token;
    };
    this.login = function(credentials) {
      var deferred = $q.defer();
      $http.post('/api/auth/login', credentials).then(function(response) {
        currentUser = response.data;
        $window.sessionStorage.setItem('authToken', currentUser.token);
        deferred.resolve(currentUser);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    this.logout = function() {
      currentUser = {};
      $window.sessionStorage.removeItem('authToken');
    };
  }]);
})();