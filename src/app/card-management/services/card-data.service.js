(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardDataService', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api';
      this.fetchAllCards = function() {
        return $http.get(BASE_URL + '/cards')
          .then(function(response) {
            return response.data.map(function(card) {
              return {
                cardId: card.cardId,
                userId: card.userId,
                cardNumber: card.cardNumber,
                cardType: card.cardType,
                cardName: card.cardName,
                creditLimit: card.creditLimit,
                availableCredit: card.availableCredit,
                outstandingAmount: card.outstandingAmount,
                monthlySpend: card.monthlySpend,
                isActive: card.isActive
              };
            });
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.fetchCardMetrics = function(cardId) {
        return $http.get(BASE_URL + '/cards/' + cardId + '/metrics')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();