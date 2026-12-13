(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$q', function($window, $q) {
      var self = this;
      self.validateSession = function() {
        var deferred = $q.defer();
        var token = $window.localStorage.getItem('authToken');
        if (token) {
          deferred.resolve({valid: true, token: token});
        } else {
          var mockToken = 'mock-token-' + Date.now();
          $window.localStorage.setItem('authToken', mockToken);
          deferred.resolve({valid: true, token: mockToken});
        }
        return deferred.promise;
      };
      self.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
    }]);
})();