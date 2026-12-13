(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['CategorizationService', '$q', function(CategorizationService, $q) {
      var self = this;
      self.analyzeSpending = function(transactions) {
        var deferred = $q.defer();
        var categorized = CategorizationService.categorizeTransactions(transactions);
        var categorySpending = {};
        var monthlyTrends = {};
        var totalSpend = 0;
        categorized.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categorySpending[cat]) {
            categorySpending[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
          }
          categorySpending[cat].totalAmount += txn.amount;
          categorySpending[cat].transactionCount++;
          totalSpend += txn.amount;
          var monthKey = txn.transactionDate.getFullYear() + '-' + String(txn.transactionDate.getMonth() + 1).padStart(2, '0');
          if (!monthlyTrends[monthKey]) {
            monthlyTrends[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthlyTrends[monthKey].totalSpend += txn.amount;
          if (!monthlyTrends[monthKey].categoryBreakdown[cat]) {
            monthlyTrends[monthKey].categoryBreakdown[cat] = 0;
          }
          monthlyTrends[monthKey].categoryBreakdown[cat] += txn.amount;
        });
        for (var cat in categorySpending) {
          categorySpending[cat].percentage = totalSpend > 0 ? ((categorySpending[cat].totalAmount / totalSpend) * 100).toFixed(2) : 0;
        }
        var result = {
          categorySpending: Object.values(categorySpending),
          monthlyTrends: Object.values(monthlyTrends).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          }),
          totalSpend: totalSpend
        };
        deferred.resolve(result);
        return deferred.promise;
      };
    }]);
})();