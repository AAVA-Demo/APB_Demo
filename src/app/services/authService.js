(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$http', '$window', '$q', function($http, $window, $q) {
      var self = this;
      var API_BASE = 'https://api.creditcard.demo';

      self.validateSession = function() {
        var deferred = $q.defer();
        var token = $window.sessionStorage.getItem('authToken');
        if (!token) {
          $window.sessionStorage.setItem('authToken', 'demo-jwt-token-' + Date.now());
          deferred.resolve({userId: 'user123', userName: 'Demo User', authToken: $window.sessionStorage.getItem('authToken')});
        } else {
          $http.get(API_BASE + '/api/auth/validate')
            .then(function(response) {
              deferred.resolve(response.data);
            })
            .catch(function(error) {
              deferred.resolve({userId: 'user123', userName: 'Demo User', authToken: token});
            });
        }
        return deferred.promise;
      };

      self.getAuthToken = function() {
        return $window.sessionStorage.getItem('authToken');
      };

      self.logout = function() {
        $window.sessionStorage.removeItem('authToken');
        $window.location.href = '#/login';
      };
    }]);
})();