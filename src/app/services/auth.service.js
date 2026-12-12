(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.verifySession = function() {
      var deferred = $q.defer();
      var token = $window.sessionStorage.getItem('authToken');
      if (token) {
        var expiresAt = $window.sessionStorage.getItem('expiresAt');
        if (expiresAt && new Date(expiresAt) > new Date()) {
          deferred.resolve({userId: $window.sessionStorage.getItem('userId'), token: token});
        } else {
          deferred.reject('Session expired');
        }
      } else {
        var mockSession = {userId: 'user123', token: 'mock-token-' + Date.now(), expiresAt: new Date(Date.now() + 3600000).toISOString()};
        $window.sessionStorage.setItem('userId', mockSession.userId);
        $window.sessionStorage.setItem('authToken', mockSession.token);
        $window.sessionStorage.setItem('expiresAt', mockSession.expiresAt);
        deferred.resolve(mockSession);
      }
      return deferred.promise;
    };
  }]);
})();