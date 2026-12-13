(function() {
  'use strict';
  angular.module('creditCardApp').factory('AnalyticsEngine', [function() {
    return {
      processTransactions: function(transactions) {
        var categorySpending = {};
        var monthlyTrends = {};
        var totalSpend = 0;
        SPENDING_CATEGORIES.forEach(function(cat) {
          categorySpending[cat] = 0;
        });
        transactions.forEach(function(txn) {
          if (categorySpending.hasOwnProperty(txn.category)) {
            categorySpending[txn.category] += txn.amount;
          }
          totalSpend += txn.amount;
          var monthKey = txn.transactionDate.toLocaleString('default', {month: 'short', year: 'numeric'});
          if (!monthlyTrends[monthKey]) {
            monthlyTrends[monthKey] = 0;
          }
          monthlyTrends[monthKey] += txn.amount;
        });
        var monthlyTrendsArray = Object.keys(monthlyTrends).map(function(month) {
          return {month: month, spend: monthlyTrends[month]};
        });
        return {
          categorySpending: categorySpending,
          monthlyTrends: monthlyTrendsArray,
          totalSpend: totalSpend,
          transactionCount: transactions.length
        };
      }
    };
  }]);
})();