(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('AnalyticsEngineService', ['CategoryClassificationService', function(CategoryClassificationService) {
    var self = this;
    self.aggregateData = function(transactions) {
      var categorySpending = {};
      var monthlyTrends = {};
      var totalSpend = 0;
      transactions.forEach(function(txn) {
        totalSpend += txn.amount;
        if (!categorySpending[txn.category]) {
          categorySpending[txn.category] = 0;
        }
        categorySpending[txn.category] += txn.amount;
        var monthKey = txn.date.getFullYear() + '-' + (txn.date.getMonth() + 1);
        if (!monthlyTrends[monthKey]) {
          monthlyTrends[monthKey] = 0;
        }
        monthlyTrends[monthKey] += txn.amount;
      });
      var categoryArray = Object.keys(categorySpending).map(function(cat) {
        return {
          category: cat,
          total: categorySpending[cat],
          percentage: ((categorySpending[cat] / totalSpend) * 100).toFixed(2)
        };
      });
      var monthlyArray = Object.keys(monthlyTrends).sort().map(function(month) {
        return {
          month: month,
          total: monthlyTrends[month]
        };
      });
      return {
        categorySpending: categoryArray,
        monthlyTrends: monthlyArray,
        totalSpend: totalSpend,
        transactionCount: transactions.length
      };
    };
    self.filterData = function(transactions, category) {
      var filtered = category ? transactions.filter(function(txn) { return txn.category === category; }) : transactions;
      return self.aggregateData(filtered);
    };
  }]);
})();