(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', '$window', 'API_CONFIG', function($http, $q, $window, API_CONFIG) {
      const self = this;
      self.validateSession = function() {
        const token = $window.sessionStorage.getItem('authToken');
        if (!token) {
          return $q.reject('AUTH_REQUIRED');
        }
        return $http.get(API_CONFIG.baseUrl + '/auth/validate')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            $window.sessionStorage.removeItem('authToken');
            return $q.reject('AUTH_REQUIRED');
          });
      };
      self.login = function(credentials) {
        return $http.post(API_CONFIG.baseUrl + '/auth/login', credentials)
          .then(function(response) {
            $window.sessionStorage.setItem('authToken', response.data.token);
            return response.data;
          });
      };
      self.logout = function() {
        $window.sessionStorage.removeItem('authToken');
      };
    }]);
})();