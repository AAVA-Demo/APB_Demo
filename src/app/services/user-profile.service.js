(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', UserProfileService);
  UserProfileService.$inject = ['$http', 'API_CONFIG'];
  function UserProfileService($http, API_CONFIG) {
    var self = this;
    self.getUserProfile = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userProfile)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching user profile:', error);
          return {
            userId: 'demo-user',
            userName: 'Demo User',
            email: 'demo@example.com',
            registeredCardIds: ['card1', 'card2', 'card3', 'card4', 'card5']
          };
        });
    };
  }
})();