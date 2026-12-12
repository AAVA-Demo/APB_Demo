(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      return {
        fetchCards: function(userId) {
          const url = userId ? API_ENDPOINTS.userCards + '/' + userId : API_ENDPOINTS.cards;
          return $http.get(url)
            .then(function(response) {
              return response.data.cards || [];
            })
            .catch(function(error) {
              console.error('Error fetching cards:', error);
              return $q.resolve([]);
            });
        }
      };
    }]);
})();