(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', UserProfileService]);
  function UserProfileService($http, $q, API_CONFIG) {
    var self = this;
    var cachedProfile = null;
    self.getUserProfile = function() {
      if (cachedProfile) {
        return $q.resolve(cachedProfile);
      }
      return $http.get(API_CONFIG.baseUrl + '/users/profile')
        .then(function(response) {
          cachedProfile = response.data;
          return cachedProfile;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    };
    self.getUserCardAssociations = function(userId) {
      return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/card-associations')
        .then(function(response) {
          return response.data;
        });
    };
  }
})();