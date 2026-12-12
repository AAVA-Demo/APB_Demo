(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      return {
        fetchAllCards: function() {
          return $http.get(API_ENDPOINTS.cards)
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