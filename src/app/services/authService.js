(function() {
  'use strict';
  angular.module('creditCardApp').service('authService', ['$http', '$window', function($http, $window) {
    const self = this;
    self.validateCardOwnership = function(userId) {
      return $http.get('/api/auth/validate', {
        params: { userId: userId },
        headers: { 'Authorization': 'Bearer ' + $window.sessionStorage.getItem('authToken') }
      }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Card ownership validation failed:', error);
        throw error;
      });
    };
    self.getAuthToken = function() {
      return $window.sessionStorage.getItem('authToken');
    };
  }]);
})();