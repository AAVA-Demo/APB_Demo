(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', '$window', function($http, $q, $window) {
      var vm = this;
      vm.token = $window.localStorage.getItem('authToken') || 'mock-sso-token-12345';
      vm.user = { name: 'John Doe', userId: 'user123' };
      vm.isAuthenticated = function() {
        var deferred = $q.defer();
        if (vm.token) {
          deferred.resolve(vm.user);
        } else {
          deferred.reject('AUTH_REQUIRED');
        }
        return deferred.promise;
      };
      vm.getToken = function() {
        return vm.token;
      };
      vm.getUser = function() {
        return vm.user;
      };
      vm.logout = function() {
        vm.token = null;
        $window.localStorage.removeItem('authToken');
      };
    }]);
})();