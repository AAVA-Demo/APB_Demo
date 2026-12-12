(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionAnalyticsService', TransactionAnalyticsService);
  TransactionAnalyticsService.$inject = ['$q'];
  function TransactionAnalyticsService($q) {
    var service = {
      aggregateByCategory: aggregateByCategory,
      calculateMonthlyTrends: calculateMonthlyTrends
    };
    return service;
    function aggregateByCategory(transactions) {
      var categoryMap = {};
      var total = 0;
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
        }
        categoryMap[txn.category].totalAmount += txn.amount;
        categoryMap[txn.category].transactionCount++;
        total += txn.amount;
      });
      var result = Object.keys(categoryMap).map(function(key) {
        var cat = categoryMap[key];
        cat.percentage = total > 0 ? (cat.totalAmount / total * 100).toFixed(2) : 0;
        return cat;
      });
      return $q.resolve(result);
    }
    function calculateMonthlyTrends(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.transactionDate);
        var key = date.getFullYear() + '-' + (date.getMonth() + 1);
        if (!monthMap[key]) {
          monthMap[key] = { month: date.toLocaleString('default', { month: 'short' }), year: date.getFullYear(), totalSpend: 0, categoryBreakdown: {} };
        }
        monthMap[key].totalSpend += txn.amount;
        if (!monthMap[key].categoryBreakdown[txn.category]) {
          monthMap[key].categoryBreakdown[txn.category] = 0;
        }
        monthMap[key].categoryBreakdown[txn.category] += txn.amount;
      });
      var result = Object.keys(monthMap).map(function(key) {
        return monthMap[key];
      }).sort(function(a, b) {
        return (a.year * 12 + parseInt(a.month)) - (b.year * 12 + parseInt(b.month));
      });
      return $q.resolve(result);
    }
  }
})();