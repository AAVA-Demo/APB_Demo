(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    const storageKey = 'creditCardAuth';
    this.validateSession = () => {
      const deferred = $q.defer();
      const session = $window.localStorage.getItem(storageKey);
      if (session) {
        try {
          const parsed = JSON.parse(session);
          if (parsed.token && new Date(parsed.expiresAt) > new Date()) {
            deferred.resolve(parsed);
          } else {
            this.createMockSession().then(deferred.resolve);
          }
        } catch (e) {
          this.createMockSession().then(deferred.resolve);
        }
      } else {
        this.createMockSession().then(deferred.resolve);
      }
      return deferred.promise;
    };
    this.createMockSession = () => {
      const deferred = $q.defer();
      const session = {
        userId: 'user_' + Math.random().toString(36).substr(2, 9),
        token: 'mock_token_' + Math.random().toString(36).substr(2, 16),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };
      $window.localStorage.setItem(storageKey, JSON.stringify(session));
      deferred.resolve(session);
      return deferred.promise;
    };
    this.getToken = () => {
      const session = $window.localStorage.getItem(storageKey);
      return session ? JSON.parse(session).token : null;
    };
  }]);
})();