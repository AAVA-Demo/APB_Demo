(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').service('CardManagementService', ['CardDataService', 'TransactionService', 'CardComparisonService', '$q', function(CardDataService, TransactionService, CardComparisonService, $q) {
    this.getAllCards = function() {
      return $q.all({
        cards: CardDataService.fetchAllCards(),
        spending: TransactionService.getCardWiseSpending()
      }).then(function(results) {
        var spendingMap = new Map();
        results.spending.forEach(function(s) {
          spendingMap.set(s.cardId, s);
        });
        return results.cards.map(function(card) {
          var spend = spendingMap.get(card.id);
          if (spend) {
            card.monthlySpend = spend.monthlySpend;
            card.lastTransactionDate = spend.lastTransactionDate;
            card.topCategory = spend.topCategory;
          }
          return card;
        });
      });
    };
    this.compareCards = function(cards, selectedIds) {
      return CardComparisonService.compareCards(cards, selectedIds);
    };
  }]);
})();