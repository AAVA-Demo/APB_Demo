(function() {
  'use strict';
  angular.module('cardManagement').service('SpendAnalysisService', ['TransactionFactory', '$q', function(TransactionFactory, $q) {
    var self = this;
    self.getCardSpendSummary = function(cardId) {
      return TransactionFactory.fetchTransactionsByCard(cardId).then(function(transactions) {
        var summary = {
          cardId: cardId,
          monthlySpend: 0,
          totalTransactions: transactions.length,
          averageTransactionAmount: 0,
          lastTransactionDate: null
        };
        if (transactions.length > 0) {
          summary.monthlySpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          summary.averageTransactionAmount = summary.monthlySpend / transactions.length;
          summary.lastTransactionDate = transactions.reduce(function(latest, t) {
            return !latest || t.date > latest ? t.date : latest;
          }, null);
        }
        return summary;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();