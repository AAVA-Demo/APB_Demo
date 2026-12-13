(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', [function() {
      this.analyzeSpendTrends = function(transactions) {
        var monthlyMap = {};
        transactions.forEach(function(txn) {
          var monthKey = txn.date.getFullYear() + '-' + String(txn.date.getMonth() + 1).padStart(2, '0');
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = {month: monthKey, totalSpend: 0, transactionCount: 0};
          }
          monthlyMap[monthKey].totalSpend += txn.amount;
          monthlyMap[monthKey].transactionCount++;
        });
        var trends = Object.values(monthlyMap).map(function(m) {
          m.averageTransactionAmount = m.transactionCount > 0 ? m.totalSpend / m.transactionCount : 0;
          return m;
        }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        var currentMonthSpend = trends.length > 0 ? trends[trends.length - 1].totalSpend : 0;
        var lastMonthSpend = trends.length > 1 ? trends[trends.length - 2].totalSpend : 0;
        var spendTrend = 'stable';
        var trendPercentage = 0;
        if (lastMonthSpend > 0) {
          trendPercentage = ((currentMonthSpend - lastMonthSpend) / lastMonthSpend) * 100;
          if (trendPercentage > 5) spendTrend = 'up';
          else if (trendPercentage < -5) spendTrend = 'down';
        }
        var categoryMap = {};
        transactions.forEach(function(txn) {
          categoryMap[txn.category] = (categoryMap[txn.category] || 0) + txn.amount;
        });
        var topCategory = Object.keys(categoryMap).reduce(function(a, b) {
          return categoryMap[a] > categoryMap[b] ? a : b;
        }, 'N/A');
        return {
          currentMonthSpend: currentMonthSpend,
          lastMonthSpend: lastMonthSpend,
          spendTrend: spendTrend,
          trendPercentage: trendPercentage,
          topCategory: topCategory,
          monthlyTrends: trends
        };
      };
    }]);
})();