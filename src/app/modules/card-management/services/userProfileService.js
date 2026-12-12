(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('userProfileService', ['$http', 'authService', function($http, authService) {
      const API_BASE = '/api';
      this.getUserProfile = function() {
        return $http.get(API_BASE + '/user/profile').then(function(response) {
          return response.data;
        });
      };
    }]);
})();