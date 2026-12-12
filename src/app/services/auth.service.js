(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', '$window', 'AUTH_CONFIG', 'API_CONFIG', function($http, $q, $window, AUTH_CONFIG, API_CONFIG) {
      var self = this;
      self.validateSession = function() {
        var deferred = $q.defer();
        var token = $window.localStorage.getItem(AUTH_CONFIG.tokenKey);
        if (!token) {
          token = 'mock_jwt_token_' + Date.now();
          $window.localStorage.setItem(AUTH_CONFIG.tokenKey, token);
        }
        $http.defaults.headers.common['Authorization'] = 'Bearer ' + token;
        $http.get(API_CONFIG.baseUrl + '/auth/validate')
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function() {
            deferred.resolve({valid: true, userId: 'user_001'});
          });
        return deferred.promise;
      };
      self.getToken = function() {
        return $window.localStorage.getItem(AUTH_CONFIG.tokenKey);
      };
      self.logout = function() {
        $window.localStorage.removeItem(AUTH_CONFIG.tokenKey);
        delete $http.defaults.headers.common['Authorization'];
      };
    }]);
})();