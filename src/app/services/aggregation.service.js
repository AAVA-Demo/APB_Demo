(function() {
  'use strict';
  angular.module('creditCardApp').service('AggregationService', ['CategorizationService', function(CategorizationService) {
    var self = this;
    self.aggregateByCategory = function(transactions) {
      var categoryTotals = {};
      var total = 0;
      transactions.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        categoryTotals[cat] = categoryTotals[cat] || {category: cat, totalSpend: 0, transactionCount: 0};
        categoryTotals[cat].totalSpend += txn.amount;
        categoryTotals[cat].transactionCount += 1;
        total += txn.amount;
      });
      var result = [];
      for (var cat in categoryTotals) {
        categoryTotals[cat].percentage = total > 0 ? (categoryTotals[cat].totalSpend / total * 100).toFixed(2) : 0;
        result.push(categoryTotals[cat]);
      }
      return result;
    };
    self.aggregateByMonth = function(transactions) {
      var monthlyData = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.transactionDate);
        var monthKey = date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2);
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
        }
        monthlyData[monthKey].totalSpend += txn.amount;
        var cat = txn.category || 'Miscellaneous';
        monthlyData[monthKey].categoryBreakdown[cat] = (monthlyData[monthKey].categoryBreakdown[cat] || 0) + txn.amount;
      });
      var result = [];
      for (var month in monthlyData) {
        var catArray = [];
        for (var cat in monthlyData[month].categoryBreakdown) {
          catArray.push({category: cat, totalSpend: monthlyData[month].categoryBreakdown[cat]});
        }
        monthlyData[month].categoryBreakdown = catArray;
        result.push(monthlyData[month]);
      }
      return result.sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    };
  }]);
})();