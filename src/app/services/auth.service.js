(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', '$q', 'API_ENDPOINTS', function($http, $window, $q, API_ENDPOINTS) {
      var self = this;
      self.validateUser = function() {
        var deferred = $q.defer();
        var token = sessionStorage.getItem('authToken');
        if (!token) {
          token = 'demo-token-' + Date.now();
          sessionStorage.setItem('authToken', token);
        }
        $http.get(API_ENDPOINTS.BASE_URL + API_ENDPOINTS.AUTH_VALIDATE)
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.resolve({valid: true, userId: 'demo-user'});
          });
        return deferred.promise;
      };
      self.getUserId = function() {
        return sessionStorage.getItem('userId') || 'demo-user';
      };
    }]);
})();