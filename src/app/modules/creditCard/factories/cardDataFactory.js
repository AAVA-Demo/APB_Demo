(function() {
  'use strict';
  angular.module('creditCardModule')
    .factory('cardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      return {
        fetchCards: function() {
          return $http.get(API_ENDPOINTS.CARDS)
            .then(function(response) {
              return response.data;
            })
            .catch(function(err) {
              console.error('Error fetching cards:', err);
              return $q.reject(err);
            });
        },
        fetchCardById: function(cardId) {
          return $http.get(API_ENDPOINTS.CARDS + '/' + cardId)
            .then(function(response) {
              return response.data;
            })
            .catch(function(err) {
              console.error('Error fetching card details:', err);
              return $q.reject(err);
            });
        }
      };
    }]);
})();