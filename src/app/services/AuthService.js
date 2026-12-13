(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', function($window) {
      const self = this;
      self.getCurrentUser = function() {
        const user = $window.sessionStorage.getItem('currentUser');
        return user ? JSON.parse(user) : {userId: 'demo-user-123', token: 'demo-token'};
      };
      self.getToken = function() {
        const user = self.getCurrentUser();
        return user.token;
      };
    }]);
})();