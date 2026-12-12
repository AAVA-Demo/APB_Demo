(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var factory = {};
      factory.fetchAllCards = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
          .then(function(response) {
            return response.data.map(function(card) {
              return {
                cardId: card.id,
                cardNumber: card.maskedNumber,
                creditLimit: card.limit,
                currentBalance: card.balance,
                availableCredit: card.limit - card.balance
              };
            });
          })
          .catch(function(error) {
            console.error('Error fetching cards:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();