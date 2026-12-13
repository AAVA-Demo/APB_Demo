(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsDataService', ['TransactionService', '$filter', function(TransactionService, $filter) {
    var self = this;
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.aggregateByCategory = function(transactions) {
      var categoryMap = {};
      var total = 0;
      categories.forEach(function(cat) {
        categoryMap[cat] = {category: cat, totalSpend: 0, transactionCount: 0, percentage: 0};
      });
      transactions.forEach(function(txn) {
        if (categoryMap[txn.category]) {
          categoryMap[txn.category].totalSpend += txn.amount;
          categoryMap[txn.category].transactionCount++;
          total += txn.amount;
        }
      });
      var result = [];
      categories.forEach(function(cat) {
        categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].totalSpend / total * 100).toFixed(2) : 0;
        result.push(categoryMap[cat]);
      });
      return result;
    };
    self.computeTrends = function(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var month = $filter('date')(txn.transactionDate, 'yyyy-MM');
        if (!monthMap[month]) {
          monthMap[month] = [];
        }
        monthMap[month].push(txn);
      });
      var trends = [];
      Object.keys(monthMap).sort().forEach(function(month) {
        trends.push({
          month: month,
          categorySpends: self.aggregateByCategory(monthMap[month])
        });
      });
      return trends;
    };
  }]);
})();