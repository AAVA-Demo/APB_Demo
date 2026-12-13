(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', 'SessionService', function($http, $q, SessionService) {
      var self = this;

      self.validateSession = function() {
        var session = SessionService.getSession();
        if (session && session.authToken && new Date(session.tokenExpiry) > new Date()) {
          return $q.resolve(session);
        }
        var mockSession = {
          userId: 'user123',
          userName: 'John Doe',
          authToken: 'mock-jwt-token-' + Date.now(),
          tokenExpiry: new Date(Date.now() + 3600000).toISOString(),
          roles: ['USER']
        };
        SessionService.setSession(mockSession);
        return $q.resolve(mockSession);
      };

      self.login = function(credentials) {
        return self.validateSession();
      };

      self.logout = function() {
        SessionService.clearSession();
        return $q.resolve();
      };
    }]);
})();