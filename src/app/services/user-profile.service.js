(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserProfileService', ['$http', '$q', function($http, $q) {
      var service = {
        getUserProfile: getUserProfile
      };
      return service;
      function getUserProfile(userId) {
        return $http.get('/api/users/' + userId + '/profile')
          .then(function(response) {
            return response.data;
          })
          .catch(function() {
            return {
              userId: userId,
              userName: 'John Doe',
              cardIds: ['card-001', 'card-002', 'card-003']
            };
          });
      }
    }]);
})();