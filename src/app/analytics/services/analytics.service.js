(function() {
  'use strict';
  angular.module('analytics.module')
    .service('AnalyticsService', ['TransactionService', 'CategoryFactory', '$q', function(TransactionService, CategoryFactory, $q) {
      var self = this;
      self.getSpendingAnalytics = function(userId) {
        return TransactionService.fetchTransactions(userId).then(function(transactions) {
          var monthlyTrends = {};
          var categorySpending = {};
          var totalSpend = 0;
          transactions.forEach(function(txn) {
            var month = new Date(txn.date).toISOString().substring(0, 7);
            if (!monthlyTrends[month]) {
              monthlyTrends[month] = { month: month, totalSpend: 0, transactionCount: 0 };
            }
            monthlyTrends[month].totalSpend += txn.amount;
            monthlyTrends[month].transactionCount++;
            var category = CategoryFactory.categorizeTransaction(txn);
            if (!categorySpending[category]) {
              categorySpending[category] = { category: category, amount: 0, transactionCount: 0 };
            }
            categorySpending[category].amount += txn.amount;
            categorySpending[category].transactionCount++;
            totalSpend += txn.amount;
          });
          var categoryArray = Object.values(categorySpending).map(function(cat) {
            cat.percentage = totalSpend > 0 ? (cat.amount / totalSpend * 100).toFixed(2) : 0;
            return cat;
          });
          return {
            userId: userId,
            monthlyTrends: Object.values(monthlyTrends),
            categorySpending: categoryArray,
            lastUpdated: new Date()
          };
        });
      };
      self.getFilteredData = function(userId, category) {
        return TransactionService.fetchTransactions(userId).then(function(transactions) {
          var filtered = transactions.filter(function(txn) {
            return CategoryFactory.categorizeTransaction(txn) === category;
          });
          return filtered;
        });
      };
    }]);
})();