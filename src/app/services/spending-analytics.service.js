(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendingAnalyticsService', ['TransactionDataService', '$q', function(TransactionDataService, $q) {
      const self = this;
      self.getAnalytics = function(dateRange) {
        return TransactionDataService.getTransactions(dateRange).then(function(transactions) {
          const analytics = {
            monthlyTrends: [],
            categoryBreakdown: {},
            totalTransactions: transactions.length,
            periodStart: dateRange.startDate,
            periodEnd: dateRange.endDate
          };
          const monthlyMap = {};
          const categoryMap = {};
          transactions.forEach(function(txn) {
            const monthKey = new Date(txn.transactionDate).toISOString().substring(0, 7);
            monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + txn.amount;
            categoryMap[txn.category] = (categoryMap[txn.category] || 0) + txn.amount;
          });
          Object.keys(monthlyMap).sort().forEach(function(month) {
            analytics.monthlyTrends.push({ month: month, totalSpend: monthlyMap[month] });
          });
          analytics.categoryBreakdown = categoryMap;
          return analytics;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();