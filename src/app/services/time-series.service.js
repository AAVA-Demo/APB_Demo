(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TimeSeriesService', TimeSeriesService);
  TimeSeriesService.$inject = ['CategoryAggregationService'];
  function TimeSeriesService(CategoryAggregationService) {
    this.calculateMonthlyTrends = calculateMonthlyTrends;
    function calculateMonthlyTrends(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.date);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = [];
        }
        monthMap[monthKey].push(txn);
      });
      var trends = [];
      Object.keys(monthMap).sort().forEach(function(monthKey) {
        var monthTxns = monthMap[monthKey];
        var totalSpend = monthTxns.reduce(function(sum, t) { return sum + t.amount; }, 0);
        var categoryBreakdown = CategoryAggregationService.aggregateByCategory(monthTxns);
        trends.push({
          month: monthKey,
          totalSpend: totalSpend,
          categoryBreakdown: categoryBreakdown
        });
      });
      return trends;
    }
  }
})();