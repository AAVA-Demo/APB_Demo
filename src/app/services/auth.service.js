(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
      var session = null;
      this.isAuthenticated = function() {
        if (session && session.expiresAt > new Date()) {
          return true;
        }
        var stored = $window.sessionStorage.getItem('userSession');
        if (stored) {
          session = JSON.parse(stored);
          return session.expiresAt > new Date().getTime();
        }
        return false;
      };
      this.getToken = function() {
        if (this.isAuthenticated()) {
          return session ? session.token : JSON.parse($window.sessionStorage.getItem('userSession')).token;
        }
        return null;
      };
      this.getUserId = function() {
        if (this.isAuthenticated()) {
          return session ? session.userId : JSON.parse($window.sessionStorage.getItem('userSession')).userId;
        }
        return null;
      };
      this.mockLogin = function() {
        var mockSession = {
          userId: 'user_12345',
          token: 'mock_token_' + Date.now(),
          expiresAt: new Date().getTime() + 3600000,
          isAuthenticated: true
        };
        session = mockSession;
        $window.sessionStorage.setItem('userSession', JSON.stringify(mockSession));
        return $q.resolve(mockSession);
      };
      this.logout = function() {
        session = null;
        $window.sessionStorage.removeItem('userSession');
      };
    }]);
})();