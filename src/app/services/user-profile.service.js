(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      this.getUserProfile = function() {
        return $http.get(API_BASE + '/user/profile')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.getUserCards = function() {
        return $http.get(API_BASE + '/user/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();