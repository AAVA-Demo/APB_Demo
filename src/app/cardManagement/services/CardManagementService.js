(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardManagementService', ['$q', 'CreditCardDataFactory', 'TransactionDataFactory', function($q, CreditCardDataFactory, TransactionDataFactory) {
      this.getCardPortfolio = function() {
        return CreditCardDataFactory.fetchAllCards().then(function(cards) {
          var totalLimit = cards.reduce(function(sum, card) { return sum + card.cardLimit; }, 0);
          var totalOutstanding = cards.reduce(function(sum, card) { return sum + card.outstandingBalance; }, 0);
          return {
            userId: 'USER001',
            cards: cards,
            totalCards: cards.length,
            totalLimit: totalLimit,
            totalOutstanding: totalOutstanding
          };
        });
      };
      this.getCardSpendAnalysis = function(cardId) {
        return $q.all({
          card: CreditCardDataFactory.fetchCardById(cardId),
          transactions: TransactionDataFactory.fetchTransactions(12)
        }).then(function(results) {
          var cardTransactions = results.transactions.filter(function(t) { return t.cardId === cardId; });
          var categoryBreakdown = {};
          cardTransactions.forEach(function(t) {
            if (!categoryBreakdown[t.category]) {
              categoryBreakdown[t.category] = 0;
            }
            categoryBreakdown[t.category] += t.amount;
          });
          var totalSpend = cardTransactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          var categoryArray = Object.keys(categoryBreakdown).map(function(cat) {
            return {
              category: cat,
              totalSpend: categoryBreakdown[cat],
              percentage: totalSpend > 0 ? (categoryBreakdown[cat] / totalSpend * 100).toFixed(1) : 0
            };
          });
          return {
            card: results.card,
            totalSpend: totalSpend,
            transactionCount: cardTransactions.length,
            categoryBreakdown: categoryArray
          };
        });
      };
    }]);
})();