(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', UserProfileService);
  UserProfileService.$inject = ['$http', '$q'];
  function UserProfileService($http, $q) {
    const service = {
      getUserProfile: getUserProfile
    };
    return service;
    function getUserProfile() {
      return $http.get('/api/users/profile').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject('Failed to retrieve user profile: ' + (error.data?.message || 'Unknown error'));
      });
    }
  }
})();