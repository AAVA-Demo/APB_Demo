(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', UserProfileService]);
  function UserProfileService($http, $q) {
    this.getUserProfile = function() {
      return $http.get('/api/user/profile').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.updateProfile = function(profileData) {
      return $http.put('/api/user/profile', profileData).then(function(response) {
        return response.data;
      });
    };
  }
})();