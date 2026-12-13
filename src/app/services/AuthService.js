(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      this.getUserId = function() {
        return $window.localStorage.getItem('userId') || 'user123';
      };
      this.setUserId = function(userId) {
        $window.localStorage.setItem('userId', userId);
      };
    }]);
})();