(function() {
  'use strict';
  angular.module('creditCardApp').service('TrendAnalysisService', ['CategoryClassificationFactory', function(CategoryClassificationFactory) {
    this.computeMonthlyTrends = function(transactions) {
      var monthlyData = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.transactionDate);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
        }
        monthlyData[monthKey].totalSpend += txn.amount;
        monthlyData[monthKey].transactions.push(txn);
      });
      var trends = Object.keys(monthlyData).sort().map(function(key) {
        var data = monthlyData[key];
        return {
          month: data.month,
          totalSpend: data.totalSpend,
          categoryBreakdown: CategoryClassificationFactory.aggregateByCategory(data.transactions)
        };
      });
      return trends.slice(-12);
    };
  }]);
})();