(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardAnalysisService', ['TransactionRepository', 'DashboardKPIService', '$q', function(TransactionRepository, DashboardKPIService, $q) {
      const self = this;
      
      self.getCardSpendSummary = function(cardId) {
        return TransactionRepository.getTransactions(cardId, null).then(function(transactions) {
          if (transactions.length === 0) {
            return null;
          }
          
          const summary = transactions.reduce(function(acc, txn) {
            acc.totalSpend += txn.amount;
            acc.transactionCount++;
            const txnDate = new Date(txn.date);
            if (!acc.lastTransactionDate || txnDate > acc.lastTransactionDate) {
              acc.lastTransactionDate = txnDate;
            }
            return acc;
          }, {
            cardId: cardId,
            cardName: transactions[0].cardName,
            totalSpend: 0,
            transactionCount: 0,
            lastTransactionDate: null
          });
          
          return summary;
        });
      };
      
      self.compareCards = function(cardIds) {
        const promises = cardIds.map(function(cardId) {
          return self.getCardSpendSummary(cardId);
        });
        return $q.all(promises);
      };
    }]);
})();