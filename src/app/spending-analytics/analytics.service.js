(function() {
  'use strict';
  angular.module('spendingAnalyticsModule', [])
    .service('AnalyticsService', ['TransactionDataFactory', 'CategorizationService', '$q', function(TransactionDataFactory, CategorizationService, $q) {
      var self = this;
      self.getSpendingAnalytics = function(dateRange) {
        var deferred = $q.defer();
        TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions) {
          var categorized = CategorizationService.categorizeTransactions(transactions);
          var categoryMap = {};
          var monthMap = {};
          var totalAmount = 0;
          categorized.forEach(function(txn) {
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = 0;
            }
            categoryMap[txn.category] += txn.amount;
            totalAmount += txn.amount;
            var monthKey = txn.date.getFullYear() + '-' + (txn.date.getMonth() + 1);
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = 0;
            }
            monthMap[monthKey] += txn.amount;
          });
          var categoryWiseSpending = Object.keys(categoryMap).map(function(cat) {
            return {
              category: cat,
              totalAmount: categoryMap[cat],
              percentage: (categoryMap[cat] / totalAmount * 100).toFixed(1)
            };
          });
          var monthlyTrends = Object.keys(monthMap).sort().map(function(month) {
            return {
              month: month,
              totalSpend: monthMap[month]
            };
          });
          var analytics = {
            categoryWiseSpending: categoryWiseSpending,
            monthlyTrends: monthlyTrends,
            totalTransactions: transactions.length,
            dateRange: dateRange || {startDate: null, endDate: null}
          };
          deferred.resolve(analytics);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();