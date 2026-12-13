(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', AnalyticsService);
  AnalyticsService.$inject = ['TransactionDataFactory', '$q'];
  function AnalyticsService(TransactionDataFactory, $q) {
    this.getSpendingAnalytics = function(period) {
      var deferred = $q.defer();
      TransactionDataFactory.fetchTransactions(period).then(function(transactions) {
        var categoryMap = {};
        var monthlyMap = {};
        var totalSpend = 0;
        transactions.forEach(function(t) {
          totalSpend += t.amount;
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = {category: t.category, totalSpend: 0, transactionCount: 0};
          }
          categoryMap[t.category].totalSpend += t.amount;
          categoryMap[t.category].transactionCount++;
          var monthKey = t.transactionDate.getFullYear() + '-' + String(t.transactionDate.getMonth() + 1).padStart(2, '0');
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthlyMap[monthKey].totalSpend += t.amount;
          if (!monthlyMap[monthKey].categoryBreakdown[t.category]) {
            monthlyMap[monthKey].categoryBreakdown[t.category] = 0;
          }
          monthlyMap[monthKey].categoryBreakdown[t.category] += t.amount;
        });
        var categorySummaries = Object.values(categoryMap).map(function(c) {
          c.percentage = totalSpend > 0 ? Math.round((c.totalSpend / totalSpend) * 10000) / 100 : 0;
          return c;
        });
        var monthlyTrends = Object.values(monthlyMap).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        deferred.resolve({categorySummaries: categorySummaries, monthlyTrends: monthlyTrends});
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }
})();