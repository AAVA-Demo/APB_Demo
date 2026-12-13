(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', '$http', function($window, $http) {
    var self = this;
    self.currentUser = null;
    self.getCurrentUser = function() {
      if (self.currentUser) {
        return self.currentUser;
      }
      var storedUser = $window.localStorage.getItem('currentUser');
      if (storedUser) {
        self.currentUser = JSON.parse(storedUser);
      } else {
        self.currentUser = { userId: 'user123', name: 'John Doe' };
        $window.localStorage.setItem('currentUser', JSON.stringify(self.currentUser));
      }
      return self.currentUser;
    };
    self.getAuthToken = function() {
      return $window.localStorage.getItem('authToken') || 'mock-token-12345';
    };
  }]);
})();