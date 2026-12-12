(function() {
  'use strict';
  angular.module('creditCardApp').service('analyticsEngineService', [function() {
    this.aggregateByCategory = function(transactions) {
      var categorySpending = {
        'Food & Dining': 0,
        'Fuel': 0,
        'Shopping': 0,
        'Travel': 0,
        'Entertainment': 0,
        'Utilities': 0,
        'Healthcare': 0,
        'Education': 0,
        'Miscellaneous': 0
      };
      transactions.forEach(function(txn) {
        if (categorySpending.hasOwnProperty(txn.category)) {
          categorySpending[txn.category] += txn.amount;
        } else {
          categorySpending['Miscellaneous'] += txn.amount;
        }
      });
      return categorySpending;
    };
    this.calculateMonthlyTrends = function(transactions) {
      var monthlyMap = new Map();
      transactions.forEach(function(txn) {
        var date = new Date(txn.date);
        var monthKey = date.getFullYear() + '-' + (date.getMonth() + 1).toString().padStart(2, '0');
        if (!monthlyMap.has(monthKey)) {
          monthlyMap.set(monthKey, 0);
        }
        monthlyMap.set(monthKey, monthlyMap.get(monthKey) + txn.amount);
      });
      var trends = [];
      monthlyMap.forEach(function(totalSpend, month) {
        trends.push({ month: month, totalSpend: totalSpend });
      });
      return trends.sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    };
  }]);
})();