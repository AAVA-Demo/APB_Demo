(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getUserProfile = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userProfile)
          .then(function(response) {
            return response.data || mockProfile();
          })
          .catch(function() {
            return mockProfile();
          });
      };
      function mockProfile() {
        return {
          userId: 'u1',
          name: 'John Doe',
          email: 'john.doe@example.com',
          cardIds: ['c1', 'c2', 'c3', 'c4', 'c5']
        };
      }
    }]);
})();