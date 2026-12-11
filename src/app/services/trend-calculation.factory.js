(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TrendCalculationFactory', [function() {
      return {
        calculateMonthlyTrends: function(transactions) {
          const monthlyMap = {};
          transactions.forEach(function(txn) {
            const monthKey = new Date(txn.date).toLocaleString('default', { month: 'short', year: 'numeric' });
            if (!monthlyMap[monthKey]) {
              monthlyMap[monthKey] = 0;
            }
            monthlyMap[monthKey] += txn.amount;
          });
          return Object.keys(monthlyMap).map(function(month) {
            return { month: month, totalSpend: monthlyMap[month] };
          });
        }
      };
    }]);
})();