(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('dataAggregationService', ['$filter', function($filter) {
      var self = this;
      self.calculateTrends = function(transactions) {
        var monthMap = new Map();
        transactions.forEach(function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap.has(monthKey)) {
            monthMap.set(monthKey, {month: monthKey, totalSpend: 0, transactionCount: 0});
          }
          var monthData = monthMap.get(monthKey);
          monthData.totalSpend += txn.amount;
          monthData.transactionCount++;
        });
        var trends = Array.from(monthMap.values());
        trends.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        return trends;
      };
      self.filterByCategory = function(transactions, category) {
        if (!category) return transactions;
        return transactions.filter(function(txn) {
          return txn.category === category;
        });
      };
      self.filterByDateRange = function(transactions, startDate, endDate) {
        return transactions.filter(function(txn) {
          var txnDate = new Date(txn.transactionDate);
          var start = startDate ? new Date(startDate) : null;
          var end = endDate ? new Date(endDate) : null;
          if (start && txnDate < start) return false;
          if (end && txnDate > end) return false;
          return true;
        });
      };
    }]);
})();