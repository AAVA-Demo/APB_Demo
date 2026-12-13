(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SessionService', ['$window', function($window) {
      var self = this;
      var SESSION_KEY = 'cc_session';

      self.setSession = function(session) {
        $window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
      };

      self.getSession = function() {
        var data = $window.sessionStorage.getItem(SESSION_KEY);
        return data ? JSON.parse(data) : null;
      };

      self.clearSession = function() {
        $window.sessionStorage.removeItem(SESSION_KEY);
      };
    }]);
})();