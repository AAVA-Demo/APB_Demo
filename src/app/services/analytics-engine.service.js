(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', AnalyticsEngineService);
  function AnalyticsEngineService() {
    var self = this;
    self.aggregateByCategory = function(transactions) {
      var categoryMap = {};
      var total = 0;
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = {category: txn.category, totalSpend: 0, transactionCount: 0, percentage: 0};
        }
        categoryMap[txn.category].totalSpend += txn.amount;
        categoryMap[txn.category].transactionCount++;
        total += txn.amount;
      });
      var result = [];
      for (var cat in categoryMap) {
        categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].totalSpend / total * 100).toFixed(2) : 0;
        result.push(categoryMap[cat]);
      }
      return result;
    };
    self.aggregateByMonth = function(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.transactionDate);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
        }
        monthMap[monthKey].totalSpend += txn.amount;
        if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
          monthMap[monthKey].categoryBreakdown[txn.category] = 0;
        }
        monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
      });
      var result = [];
      for (var month in monthMap) {
        var catArray = [];
        for (var cat in monthMap[month].categoryBreakdown) {
          catArray.push({category: cat, totalSpend: monthMap[month].categoryBreakdown[cat]});
        }
        result.push({month: monthMap[month].month, totalSpend: monthMap[month].totalSpend, categoryBreakdown: catArray});
      }
      result.sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
      return result;
    };
  }
})();