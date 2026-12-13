(function() {
  'use strict';
  angular.module('transactionManagement')
    .factory('TrendAnalysisFactory', [function() {
      return {
        calculateMonthlyTrends: function(transactions) {
          var monthMap = {};
          transactions.forEach(function(t) {
            var date = new Date(t.transactionDate);
            var key = date.getFullYear() + '-' + (date.getMonth() + 1);
            if (!monthMap[key]) {
              monthMap[key] = {
                month: date.toLocaleString('default', {month: 'short'}),
                year: date.getFullYear(),
                totalSpend: 0,
                transactionCount: 0,
                changePercentage: 0
              };
            }
            monthMap[key].totalSpend += t.amount;
            monthMap[key].transactionCount++;
          });
          var result = [];
          for (var key in monthMap) {
            result.push(monthMap[key]);
          }
          result.sort(function(a, b) {
            return (a.year * 12 + parseInt(a.month)) - (b.year * 12 + parseInt(b.month));
          });
          for (var i = 1; i < result.length; i++) {
            var prev = result[i - 1].totalSpend;
            var curr = result[i].totalSpend;
            result[i].changePercentage = prev > 0 ? ((curr - prev) / prev * 100) : 0;
          }
          return result;
        }
      };
    }]);
})();