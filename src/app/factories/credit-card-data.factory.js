(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const factory = {};
      factory.fetchAllCards = function() {
        return $http.get(API_ENDPOINTS.CARDS)
          .then(response => {
            return response.data || [];
          })
          .catch(error => {
            console.error('Error fetching all cards:', error);
            if (error.status === 404 || error.status === -1) {
              return [];
            }
            return $q.reject(error);
          });
      };
      factory.fetchCardDetails = function(cardId) {
        return $http.get(API_ENDPOINTS.CARDS + '/' + cardId)
          .then(response => response.data)
          .catch(error => {
            console.error('Error fetching card details for ' + cardId + ':', error);
            return $q.reject(error);
          });
      };
      factory.fetchMultipleCards = function(cardIds) {
        const promises = cardIds.map(cardId => factory.fetchCardDetails(cardId));
        return $q.all(promises)
          .then(cards => cards.filter(card => card !== null))
          .catch(error => {
            console.error('Error fetching multiple cards:', error);
            return [];
          });
      };
      return factory;
    }]);
})();