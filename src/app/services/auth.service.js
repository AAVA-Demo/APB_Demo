(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('authService', ['$window', function($window) {
      var self = this;
      var TOKEN_KEY = 'jwt_token';
      var USER_KEY = 'user_id';
      
      self.initSession = function() {
        if (!$window.sessionStorage.getItem(TOKEN_KEY)) {
          var mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyMTIzIiwiaWF0IjoxNjAwMDAwMDAwfQ.mock';
          $window.sessionStorage.setItem(TOKEN_KEY, mockToken);
          $window.sessionStorage.setItem(USER_KEY, 'user123');
        }
      };
      
      self.getUserToken = function() {
        return $window.sessionStorage.getItem(TOKEN_KEY);
      };
      
      self.getUserId = function() {
        return $window.sessionStorage.getItem(USER_KEY);
      };
      
      self.isAuthenticated = function() {
        return !!self.getUserToken();
      };
      
      self.logout = function() {
        $window.sessionStorage.removeItem(TOKEN_KEY);
        $window.sessionStorage.removeItem(USER_KEY);
      };
    }]);
})();