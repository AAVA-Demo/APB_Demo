(function() {
  'use strict';
  angular.module('creditCardApp').service('SpendingTrendsService', SpendingTrendsService);
  SpendingTrendsService.$inject = ['TransactionCategorizationService'];
  function SpendingTrendsService(TransactionCategorizationService) {
    var service = { calculateMonthlyTrends: calculateMonthlyTrends };
    return service;
    function calculateMonthlyTrends(transactions) {
      var monthMap = {};
      angular.forEach(transactions, function(txn) {
        var date = new Date(txn.transactionDate);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
        }
        monthMap[monthKey].totalSpend += txn.amount || 0;
        monthMap[monthKey].transactions.push(txn);
      });
      var trends = [];
      var sortedMonths = Object.keys(monthMap).sort();
      for (var i = 0; i < sortedMonths.length; i++) {
        var monthKey = sortedMonths[i];
        var monthData = monthMap[monthKey];
        var categoryBreakdown = TransactionCategorizationService.categorizeAndAggregate(monthData.transactions);
        var changeFromPrevious = 0;
        if (i > 0) {
          var prevMonthKey = sortedMonths[i - 1];
          var prevTotal = monthMap[prevMonthKey].totalSpend;
          changeFromPrevious = prevTotal > 0 ? ((monthData.totalSpend - prevTotal) / prevTotal * 100).toFixed(2) : 0;
        }
        trends.push({
          month: monthKey,
          totalSpend: monthData.totalSpend,
          categoryBreakdown: categoryBreakdown,
          changeFromPrevious: parseFloat(changeFromPrevious)
        });
      }
      return trends;
    }
  }
})();