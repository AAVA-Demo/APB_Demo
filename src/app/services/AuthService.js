(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AuthService', ['$http', '$window', 'AUTH_CONFIG', function($http, $window, AUTH_CONFIG) {
      var self = this;
      self.currentUser = null;
      self.isAuthenticated = function() {
        var token = $window.localStorage.getItem(AUTH_CONFIG.tokenKey);
        return !!token;
      };
      self.getCurrentUser = function() {
        if (self.currentUser) {
          return self.currentUser;
        }
        var userStr = $window.localStorage.getItem('current_user');
        if (userStr) {
          self.currentUser = JSON.parse(userStr);
        } else {
          self.currentUser = {userId: 'user123', userName: 'Demo User', email: 'demo@example.com'};
          $window.localStorage.setItem('current_user', JSON.stringify(self.currentUser));
        }
        return self.currentUser;
      };
      self.login = function(credentials) {
        return $http.post(AUTH_CONFIG.ssoEndpoint + '/login', credentials)
          .then(function(response) {
            $window.localStorage.setItem(AUTH_CONFIG.tokenKey, response.data.token);
            self.currentUser = response.data.user;
            $window.localStorage.setItem('current_user', JSON.stringify(self.currentUser));
            return self.currentUser;
          });
      };
      self.logout = function() {
        $window.localStorage.removeItem(AUTH_CONFIG.tokenKey);
        $window.localStorage.removeItem('current_user');
        self.currentUser = null;
      };
    }]);
  AuthService.$inject = ['$http', '$window', 'AUTH_CONFIG'];
})();