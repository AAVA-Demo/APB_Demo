(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.session = null;
    self.initSession = function() {
      var stored = $window.sessionStorage.getItem('userSession');
      if (stored) {
        self.session = JSON.parse(stored);
      } else {
        self.session = {
          userId: 'user123',
          username: 'demo_user',
          token: 'mock-jwt-token-' + Date.now(),
          cardIds: ['card001', 'card002', 'card003']
        };
        $window.sessionStorage.setItem('userSession', JSON.stringify(self.session));
      }
    };
    self.getUserSession = function() {
      return self.session;
    };
    self.getToken = function() {
      return self.session ? self.session.token : null;
    };
    self.logout = function() {
      self.session = null;
      $window.sessionStorage.removeItem('userSession');
    };
  }]);
})();