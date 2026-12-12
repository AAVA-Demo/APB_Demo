(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', UserProfileService);
  UserProfileService.$inject = ['$http', '$q'];
  function UserProfileService($http, $q) {
    var service = {
      getUserProfile: getUserProfile
    };
    return service;
    function getUserProfile(userId) {
      return $http.get('/api/users/' + userId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();