(function() {
  'use strict';
  angular.module('creditCardApp').service('MonthlyAggregationService', ['TransactionAPI', '$cacheFactory', '$q', function(TransactionAPI, $cacheFactory, $q) {
    var cache = $cacheFactory('monthlyAggregationCache');
    this.aggregateByMonth = function(categorizedTransactions) {
      var cacheKey = 'monthlyTrends';
      var cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      var monthlyMap = {};
      categorizedTransactions.forEach(function(t) {
        var date = new Date(t.date);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthlyMap[monthKey]) {
          monthlyMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
        }
        monthlyMap[monthKey].totalSpend += t.amount;
        if (!monthlyMap[monthKey].categoryBreakdown[t.category]) {
          monthlyMap[monthKey].categoryBreakdown[t.category] = { category: t.category, totalAmount: 0, transactionCount: 0 };
        }
        monthlyMap[monthKey].categoryBreakdown[t.category].totalAmount += t.amount;
        monthlyMap[monthKey].categoryBreakdown[t.category].transactionCount += 1;
      });
      var trends = Object.keys(monthlyMap).sort().map(function(key) {
        var trend = monthlyMap[key];
        trend.categoryBreakdown = Object.values(trend.categoryBreakdown).map(function(cb) {
          cb.percentage = (cb.totalAmount / trend.totalSpend * 100).toFixed(2);
          return cb;
        });
        return trend;
      });
      cache.put(cacheKey, trends);
      return $q.resolve(trends);
    };
  }]);
})();