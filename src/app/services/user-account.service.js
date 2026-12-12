(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserAccountService', ['$http', '$q', function($http, $q) {
      function getUserCards(userId) {
        return $http.get('/api/users/' + userId + '/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('User cards fetch error:', error);
            return $q.reject(error);
          });
      }
      
      function getMockUserCards() {
        return $q.resolve(['card001', 'card002', 'card003']);
      }
      
      return {
        getUserCards: getUserCards,
        getMockUserCards: getMockUserCards
      };
    }]);
})();