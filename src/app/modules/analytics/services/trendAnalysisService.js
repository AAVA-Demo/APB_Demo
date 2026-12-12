(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('trendAnalysisService', ['categorizationService', function(categorizationService) {
      this.calculateMonthlyTrends = function(transactions) {
        const monthMap = {};
        transactions.forEach(function(txn) {
          const date = new Date(txn.transactionDate);
          const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = [];
          }
          monthMap[monthKey].push(txn);
        });
        const trends = [];
        Object.keys(monthMap).sort().forEach(function(month) {
          const monthTransactions = monthMap[month];
          const totalSpend = monthTransactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          const categoryBreakdown = categorizationService.aggregateByCategory(monthTransactions);
          trends.push({
            month: month,
            totalSpend: totalSpend,
            categoryBreakdown: categoryBreakdown
          });
        });
        return trends;
      };
    }]);
})();