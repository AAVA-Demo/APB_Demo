(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      var currentUser = null;
      var tokenKey = 'cc_auth_token';
      self.getCurrentUser = function() {
        var deferred = $q.defer();
        if (currentUser) {
          deferred.resolve(currentUser);
        } else {
          var token = self.getToken();
          if (token) {
            currentUser = {userId: 'user123', name: 'Demo User'};
            deferred.resolve(currentUser);
          } else {
            currentUser = {userId: 'user123', name: 'Demo User'};
            self.setToken('demo_token_' + Date.now());
            deferred.resolve(currentUser);
          }
        }
        return deferred.promise;
      };
      self.getToken = function() {
        return $window.localStorage.getItem(tokenKey);
      };
      self.setToken = function(token) {
        $window.localStorage.setItem(tokenKey, token);
      };
      self.logout = function() {
        currentUser = null;
        $window.localStorage.removeItem(tokenKey);
      };
    }]);
})();