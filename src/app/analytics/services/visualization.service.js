(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('VisualizationService', ['TransactionDataService', 'CategorizationService', '$q', function(TransactionDataService, CategorizationService, $q) {
      var self = this;
      self.getSpendingAnalytics = function() {
        var deferred = $q.defer();
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 12);
        var startDateStr = startDate.toISOString().split('T')[0];
        var endDateStr = endDate.toISOString().split('T')[0];
        TransactionDataService.getTransactions(startDateStr, endDateStr)
          .then(function(transactions) {
            var categorizedTxns = CategorizationService.categorizeTransactions(transactions);
            var monthlyTrends = {};
            var categorySpending = {};
            categorizedTxns.forEach(function(txn) {
              var monthKey = new Date(txn.transactionDate).toISOString().substring(0, 7);
              if (!monthlyTrends[monthKey]) {
                monthlyTrends[monthKey] = {month: monthKey, totalSpend: 0, transactionCount: 0, categoryBreakdown: {}};
              }
              monthlyTrends[monthKey].totalSpend += txn.amount;
              monthlyTrends[monthKey].transactionCount += 1;
              if (!categorySpending[txn.category]) {
                categorySpending[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0};
              }
              categorySpending[txn.category].totalAmount += txn.amount;
              categorySpending[txn.category].transactionCount += 1;
            });
            var totalSpend = Object.values(categorySpending).reduce(function(sum, cat) {
              return sum + cat.totalAmount;
            }, 0);
            Object.keys(categorySpending).forEach(function(cat) {
              categorySpending[cat].percentage = ((categorySpending[cat].totalAmount / totalSpend) * 100).toFixed(2);
            });
            deferred.resolve({
              monthlyTrends: Object.values(monthlyTrends).sort(function(a, b) {
                return a.month.localeCompare(b.month);
              }),
              categorySpending: Object.values(categorySpending)
            });
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();