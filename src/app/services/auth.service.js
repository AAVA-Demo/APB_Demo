(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', function($http, $window) {
      var vm = this;
      vm.validateUser = function() {
        var token = $window.sessionStorage.getItem('authToken');
        if (!token) {
          token = 'mock-token-' + Date.now();
          $window.sessionStorage.setItem('authToken', token);
        }
        return Promise.resolve({validated: true, token: token});
      };
      vm.getToken = function() {
        return $window.sessionStorage.getItem('authToken');
      };
    }]);
})();