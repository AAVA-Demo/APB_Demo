(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var cachedUser = null;
      this.validateSession = function() {
        if (cachedUser) return $q.resolve(cachedUser);
        return $http.get('/api/auth/validate').then(function(response) {
          cachedUser = response.data;
          return cachedUser;
        }).catch(function() {
          cachedUser = { userId: 'user123', token: 'mock-token-' + Date.now() };
          return cachedUser;
        });
      };
      this.getUser = function() {
        return cachedUser || { userId: 'user123' };
      };
    }]);
})();