(function() {
  'use strict';
  angular.module('creditCardApp').service('DataAggregationService', [function() {
    var self = this;
    self.aggregateByCategory = function(transactions) {
      var categoryMap = {};
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = {
            category: txn.category,
            totalAmount: 0,
            transactionCount: 0,
            monthlyTrend: {}
          };
        }
        categoryMap[txn.category].totalAmount += txn.amount;
        categoryMap[txn.category].transactionCount++;
        var month = new Date(txn.date).toISOString().substring(0, 7);
        if (!categoryMap[txn.category].monthlyTrend[month]) {
          categoryMap[txn.category].monthlyTrend[month] = 0;
        }
        categoryMap[txn.category].monthlyTrend[month] += txn.amount;
      });
      var result = Object.keys(categoryMap).map(function(cat) {
        var item = categoryMap[cat];
        item.monthlyTrend = Object.keys(item.monthlyTrend).map(function(month) {
          return { month: month, amount: item.monthlyTrend[month] };
        });
        return item;
      });
      var total = result.reduce(function(sum, item) { return sum + item.totalAmount; }, 0);
      result.forEach(function(item) {
        item.percentage = total > 0 ? (item.totalAmount / total) * 100 : 0;
      });
      return result;
    };
  }]);
})();