(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('AnalyticsService', ['$q', 'TransactionDataService', 'CategorizationService', function($q, TransactionDataService, CategorizationService) {
      this.getSpendingAnalytics = function(dateRange) {
        return TransactionDataService.fetchTransactions(dateRange.startDate, dateRange.endDate).then(function(transactions) {
          var categorized = CategorizationService.categorizeTransactions(transactions);
          var monthlyTrends = aggregateByMonth(categorized);
          var categorySpending = aggregateByCategory(categorized);
          return { monthlyTrends: monthlyTrends, categorySpending: categorySpending };
        });
      };
      function aggregateByMonth(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var monthKey = formatMonth(txn.transactionDate);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0 };
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        return Object.keys(monthMap).map(function(key) { return monthMap[key]; }).sort(function(a, b) {
          return new Date(a.month) - new Date(b.month);
        });
      }
      function aggregateByCategory(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = { category: txn.category, totalSpend: 0 };
          }
          categoryMap[txn.category].totalSpend += txn.amount;
          total += txn.amount;
        });
        return Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = total > 0 ? (cat.totalSpend / total * 100).toFixed(2) : 0;
          return cat;
        });
      }
      function formatMonth(date) {
        var d = new Date(date);
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months[d.getMonth()] + ' ' + d.getFullYear();
      }
    }]);
})();