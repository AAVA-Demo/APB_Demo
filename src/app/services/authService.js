(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$http', '$localStorage', '$window', function($http, $localStorage, $window) {
      const self = this;
      self.validateSession = () => {
        if (!$localStorage.authToken) {
          $localStorage.authToken = 'mock-token-' + Date.now();
          $localStorage.userId = 'user-' + Math.floor(Math.random() * 1000);
        }
        return Promise.resolve({ valid: true, token: $localStorage.authToken });
      };
      self.getToken = () => $localStorage.authToken;
      self.getUserId = () => $localStorage.userId || 'user-123';
      self.logout = () => {
        delete $localStorage.authToken;
        delete $localStorage.userId;
        $window.location.href = '#/';
      };
    }]);
})();