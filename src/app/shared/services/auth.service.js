(function() {
  'use strict';
  angular.module('creditCardApp').service('AuthService', ['$window', '$q', AuthService]);
  function AuthService($window, $q) {
    var vm = this;
    vm.validateSession = function() {
      var deferred = $q.defer();
      var token = $window.localStorage.getItem('authToken');
      var userId = $window.localStorage.getItem('userId');
      if (token && userId) {
        deferred.resolve(userId);
      } else {
        var mockUserId = 'user123';
        $window.localStorage.setItem('userId', mockUserId);
        $window.localStorage.setItem('authToken', 'mock-token-' + Date.now());
        deferred.resolve(mockUserId);
      }
      return deferred.promise;
    };
    vm.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    vm.getUserId = function() {
      return $window.localStorage.getItem('userId');
    };
  }
})();