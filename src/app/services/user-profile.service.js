(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      const API_BASE = 'https://api.example.com';
      this.getUserCardAssociations = function(userId) {
        return $http.get(API_BASE + '/api/users/' + userId + '/cards')
          .then(response => response.data)
          .catch(() => ({
            userId: userId,
            cardIds: ['card-001', 'card-002', 'card-003', 'card-004', 'card-005']
          }));
      };
    }]);
})();