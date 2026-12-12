(function() {
  'use strict';
  angular.module('creditCardApp').service('CardAnalysisService', ['CardApiFactory', function(CardApiFactory) {
    var self = this;
    self.getCardSpendAnalysis = function(cardId) {
      return CardApiFactory.getTransactions({cardId: cardId}).$promise.then(function(transactions) {
        var categoryBreakdown = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          categoryBreakdown[cat] = (categoryBreakdown[cat] || 0) + txn.amount;
          totalSpend += txn.amount;
        });
        return {
          cardId: cardId,
          monthlySpend: totalSpend,
          categoryBreakdown: categoryBreakdown,
          transactionCount: transactions.length,
          lastTransactionDate: transactions.length > 0 ? transactions[0].transactionDate : null
        };
      });
    };
  }]);
})();