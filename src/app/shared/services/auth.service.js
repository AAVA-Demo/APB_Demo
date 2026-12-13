(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$window', '$http', 'API_CONFIG', function($window, $http, API_CONFIG) {
      var self = this;
      self.getToken = function() {
        return $window.localStorage.getItem('authToken') || 'mock-token-12345';
      };
      self.setToken = function(token) {
        $window.localStorage.setItem('authToken', token);
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
        $window.location.href = '#!/login';
      };
      self.isAuthenticated = function() {
        return !!self.getToken();
      };
    }]);
})();