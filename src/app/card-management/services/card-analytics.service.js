(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardAnalyticsService', ['TransactionService', '$q', function(TransactionService, $q) {
      var self = this;
      self.getCardMetrics = function(cardId) {
        var deferred = $q.defer();
        TransactionService.getCardTransactions(cardId)
          .then(function(transactions) {
            var metrics = {
              cardId: cardId,
              totalTransactions: transactions.length,
              averageTransactionAmount: 0,
              monthlySpend: 0,
              categoryBreakdown: {},
              utilizationRate: 0
            };
            var totalAmount = 0;
            transactions.forEach(function(txn) {
              totalAmount += txn.amount;
              metrics.categoryBreakdown[txn.category] = (metrics.categoryBreakdown[txn.category] || 0) + txn.amount;
            });
            metrics.monthlySpend = totalAmount;
            metrics.averageTransactionAmount = transactions.length > 0 ? totalAmount / transactions.length : 0;
            deferred.resolve(metrics);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();