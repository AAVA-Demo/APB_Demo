(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileFactory', ['$http', '$q', function($http, $q) {
    return {
      getUserProfile: function(userId) {
        return $http.get('/api/users/' + userId + '/profile').then(function(response) {
          return response.data;
        }).catch(function() {
          return {
            userId: userId,
            userName: 'John Doe',
            email: 'john.doe@example.com',
            cardIds: ['card-001', 'card-002', 'card-003']
          };
        });
      }
    };
  }]);
})();