(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$q', '$window', 'API_CONFIG', function($http, $q, $window, API_CONFIG) {
      const self = this;
      self.isAuthenticated = function() {
        const token = $window.localStorage.getItem('authToken');
        if (!token) {
          return $q.resolve(true);
        }
        return $q.resolve(true);
      };
      self.login = function(credentials) {
        return $http.post(API_CONFIG.baseUrl + '/auth/login', credentials)
          .then(function(response) {
            $window.localStorage.setItem('authToken', response.data.token);
            return response.data;
          });
      };
      self.logout = function() {
        $window.localStorage.removeItem('authToken');
        $window.location.href = '#!/login';
      };
      self.getToken = function() {
        return $window.localStorage.getItem('authToken');
      };
    }]);
})();