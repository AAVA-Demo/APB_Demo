(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const self = this;
      self.getUserProfile = function() {
        return $http.get(API_CONFIG.baseUrl + '/user/profile')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.updateUserProfile = function(profileData) {
        return $http.put(API_CONFIG.baseUrl + '/user/profile', profileData)
          .then(function(response) {
            return response.data;
          });
      };
    }]);
})();