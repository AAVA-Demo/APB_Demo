(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('AnalyticsEngineService', ['$filter', function($filter) {
    this.aggregateByCategory = function(transactions) {
      var categoryMap = {};
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0};
        }
        categoryMap[txn.category].totalAmount += txn.amount;
        categoryMap[txn.category].transactionCount++;
      });
      var total = Object.values(categoryMap).reduce(function(sum, cat) { return sum + cat.totalAmount; }, 0);
      return Object.values(categoryMap).map(function(cat) {
        cat.percentage = ((cat.totalAmount / total) * 100).toFixed(2);
        return cat;
      });
    };
    this.calculateMonthlyTrends = function(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var monthKey = $filter('date')(txn.date, 'yyyy-MM');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactions: []};
        }
        monthMap[monthKey].totalSpend += txn.amount;
        monthMap[monthKey].transactions.push(txn);
      });
      return Object.values(monthMap).map(function(m) {
        m.categoryBreakdown = this.aggregateByCategory(m.transactions);
        delete m.transactions;
        return m;
      }, this).sort(function(a, b) { return a.month.localeCompare(b.month); });
    };
  }]);
})();