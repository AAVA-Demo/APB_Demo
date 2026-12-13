(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.login = function(username, password) {
      var deferred = $q.defer();
      $http.post('/api/auth/login', {username: username, password: password})
        .then(function(response) {
          if (response.data && response.data.token) {
            $window.localStorage.setItem('authToken', response.data.token);
            deferred.resolve(response.data);
          } else {
            deferred.reject('Invalid response');
          }
        }, function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
    self.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    self.logout = function() {
      $window.localStorage.removeItem('authToken');
    };
    self.isAuthenticated = function() {
      return !!self.getToken();
    };
  }]);
})();