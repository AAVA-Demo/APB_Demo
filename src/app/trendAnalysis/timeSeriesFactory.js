(function() {
  'use strict';
  angular.module('trendAnalysisModule')
    .factory('TimeSeriesFactory', [function() {
      return {
        aggregateByMonth: function(transactions) {
          const monthMap = {};
          transactions.forEach(function(txn) {
            const month = txn.date.substring(0, 7);
            if (!monthMap[month]) {
              monthMap[month] = { month: month, totalSpend: 0, transactionCount: 0, categoryBreakdown: [] };
            }
            monthMap[month].totalSpend += txn.amount;
            monthMap[month].transactionCount++;
          });
          return Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
        }
      };
    }]);
})();