(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TrendAnalysisService', ['TransactionDataService', 'DashboardKPIService', '$q', function(TransactionDataService, DashboardKPIService, $q) {
      const self = this;
      
      self.getMonthlyTrends = function(dateRange) {
        return TransactionDataService.getTransactions(dateRange).then(function(transactions) {
          const monthMap = {};
          
          transactions.forEach(function(txn) {
            const date = new Date(txn.date);
            const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = { month: monthKey, totalSpend: 0 };
            }
            monthMap[monthKey].totalSpend += txn.amount;
          });
          
          const trends = Object.values(monthMap).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          });
          
          return trends;
        });
      };
      
      self.getYearOverYearComparison = function(year1, year2) {
        return TransactionDataService.getAllTransactions().then(function(transactions) {
          const year1Data = transactions.filter(function(txn) {
            return new Date(txn.date).getFullYear() === year1;
          });
          const year2Data = transactions.filter(function(txn) {
            return new Date(txn.date).getFullYear() === year2;
          });
          return {
            year1: { year: year1, totalSpend: year1Data.reduce(function(sum, t) { return sum + t.amount; }, 0) },
            year2: { year: year2, totalSpend: year2Data.reduce(function(sum, t) { return sum + t.amount; }, 0) }
          };
        });
      };
    }]);
})();