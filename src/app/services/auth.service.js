(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', function($window) {
    var self = this;
    self.userId = null;
    self.initSession = function() {
      var storedUserId = $window.localStorage.getItem('userId');
      if (storedUserId) {
        self.userId = storedUserId;
      } else {
        self.userId = 'user_' + Math.random().toString(36).substr(2, 9);
        $window.localStorage.setItem('userId', self.userId);
      }
    };
    self.getUserId = function() {
      return self.userId;
    };
    self.isAuthenticated = function() {
      return !!self.userId;
    };
  }]);
})();