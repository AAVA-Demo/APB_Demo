(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', '$window', 'API_ENDPOINTS', function($http, $q, $window, API_ENDPOINTS) {
      var self = this;
      self.validateSession = function() {
        var deferred = $q.defer();
        var mockUser = {userId: 'user123', token: 'mock-token-xyz'};
        $window.sessionStorage.setItem('currentUser', JSON.stringify(mockUser));
        deferred.resolve(mockUser);
        return deferred.promise;
      };
      self.getCurrentUser = function() {
        var userStr = $window.sessionStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
      };
      self.getAuthToken = function() {
        var user = self.getCurrentUser();
        return user ? user.token : null;
      };
    }]);
})();