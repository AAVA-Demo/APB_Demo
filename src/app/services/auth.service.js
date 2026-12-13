(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', 'API_BASE_URL', function($http, $window, $q, API_BASE_URL) {
      var self = this;
      self.validateSession = function() {
        var deferred = $q.defer();
        var token = $window.sessionStorage.getItem('authToken');
        if (token) {
          deferred.resolve(true);
        } else {
          $window.sessionStorage.setItem('authToken', 'mock-token-' + Date.now());
          deferred.resolve(true);
        }
        return deferred.promise;
      };
      self.getAuthToken = function() {
        return $window.sessionStorage.getItem('authToken');
      };
    }]);
})();