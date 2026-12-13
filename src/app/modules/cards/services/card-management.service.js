(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardManagementService', ['$q', 'CardRepositoryService', 'TransactionService', function($q, CardRepositoryService, TransactionService) {
      var service = {
        getAllCardsWithSpending: getAllCardsWithSpending
      };
      return service;

      function getAllCardsWithSpending() {
        return CardRepositoryService.getCards()
          .then(function(cards) {
            var spendingPromises = cards.map(function(card) {
              return TransactionService.getCardWiseSpending(card.cardId)
                .then(function(spending) {
                  card.monthlySpend = spending.monthlySpend || 0;
                  card.categoryBreakdown = spending.categoryBreakdown || [];
                  card.utilizationRate = card.creditLimit > 0 ? ((card.balance / card.creditLimit) * 100).toFixed(2) : 0;
                  return card;
                })
                .catch(function(error) {
                  card.monthlySpend = 0;
                  card.categoryBreakdown = [];
                  card.utilizationRate = 0;
                  card.spendingError = true;
                  return card;
                });
            });
            return $q.all(spendingPromises);
          })
          .catch(function(error) {
            console.error('Error loading cards with spending:', error);
            return $q.reject(error);
          });
      }
    }]);
})();