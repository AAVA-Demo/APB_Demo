(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('AuthService', ['$q', '$window', function($q, $window) {
      const service = this;

      service.validateSession = function() {
        const sessionData = $window.sessionStorage.getItem('userSession');
        if (sessionData) {
          try {
            const session = JSON.parse(sessionData);
            return $q.resolve(session);
          } catch (e) {
            return $q.reject('Invalid session data');
          }
        } else {
          const mockSession = {
            userId: 'user123',
            token: 'mock-token-xyz',
            ownedCardIds: ['card1', 'card2', 'card3']
          };
          $window.sessionStorage.setItem('userSession', JSON.stringify(mockSession));
          return $q.resolve(mockSession);
        }
      };
    }]);
})();