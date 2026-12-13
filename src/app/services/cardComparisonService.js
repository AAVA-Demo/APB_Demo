(function() {
  'use strict';
  angular.module('creditCardApp').factory('cardComparisonService', ['creditCardService', 'transactionService', '$q', function(creditCardService, transactionService, $q) {
    return {
      compareCards: function(cardIds) {
        const promises = cardIds.map(function(cardId) {
          return $q.all({
            card: creditCardService.getCardById(cardId),
            spending: transactionService.getCardSpending(cardId)
          });
        });
        return $q.all(promises).then(function(results) {
          return results.map(function(result) {
            return {
              cardId: result.card.cardId,
              cardName: result.card.cardName,
              creditLimit: result.card.creditLimit,
              availableCredit: result.card.availableCredit,
              outstandingAmount: result.card.outstandingAmount,
              monthlySpend: result.spending.monthlySpend,
              utilization: ((result.card.outstandingAmount / result.card.creditLimit) * 100).toFixed(2)
            };
          });
        });
      }
    };
  }]);
})();