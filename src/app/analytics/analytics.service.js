(function() {
  'use strict';
  angular.module('analytics.module').service('AnalyticsService', ['TransactionDataFactory', 'CategorizationService', '$q', function(TransactionDataFactory, CategorizationService, $q) {
    var self = this;
    self.getSpendingAnalytics = function(userId, dateRange, filters) {
      return TransactionDataFactory.getTransactions(['card1', 'card2', 'card3'], 1, 1000, filters).then(function(data) {
        return CategorizationService.getCategoryMapping().then(function() {
          var monthlyTrends = {}, categoryBreakdown = {};
          var totalSpend = 0;
          angular.forEach(data.transactions, function(txn) {
            var month = new Date(txn.transactionDate).toISOString().substring(0, 7);
            if (!monthlyTrends[month]) { monthlyTrends[month] = { month: month, totalAmount: 0, categoryBreakdown: [] }; }
            monthlyTrends[month].totalAmount += txn.amount;
            if (!categoryBreakdown[txn.category]) { categoryBreakdown[txn.category] = { categoryName: txn.category, amount: 0, transactionCount: 0 }; }
            categoryBreakdown[txn.category].amount += txn.amount;
            categoryBreakdown[txn.category].transactionCount++;
            totalSpend += txn.amount;
          });
          var categoryArray = Object.values(categoryBreakdown).map(function(c) { c.percentage = totalSpend > 0 ? (c.amount / totalSpend * 100).toFixed(2) : 0; return c; });
          return {
            userId: userId,
            period: dateRange,
            totalSpend: totalSpend,
            categoryBreakdown: categoryArray,
            monthlyTrends: Object.values(monthlyTrends)
          };
        });
      });
    };
  }]);
})();