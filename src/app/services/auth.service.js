(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$http', '$window', '$q', function($http, $window, $q) {
    var self = this;
    self.validateSession = function() {
      var token = $window.sessionStorage.getItem('authToken');
      if (!token) {
        return $q.reject('No auth token');
      }
      return $q.resolve({userId: 'user123', token: token});
    };
    self.getToken = function() {
      return $window.sessionStorage.getItem('authToken') || 'mock-token-12345';
    };
    self.getUserId = function() {
      return 'user123';
    };
    if (!$window.sessionStorage.getItem('authToken')) {
      $window.sessionStorage.setItem('authToken', 'mock-token-12345');
    }
  }]);
})();