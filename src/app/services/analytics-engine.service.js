(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', ['$q', 'TransactionDataFactory', AnalyticsEngineService]);
  function AnalyticsEngineService($q, TransactionDataFactory) {
    var self = this;
    var cachedAnalytics = null;
    self.getSpendingAnalytics = function() {
      if (cachedAnalytics) {
        return $q.resolve(cachedAnalytics);
      }
      var deferred = $q.defer();
      TransactionDataFactory.fetchTransactions().then(function(transactions) {
        var categoryMap = new Map();
        var monthlyMap = new Map();
        var totalSpend = 0;
        transactions.forEach(function(t) {
          totalSpend += t.amount;
          if (!categoryMap.has(t.category)) {
            categoryMap.set(t.category, { category: t.category, totalAmount: 0, transactionCount: 0, percentage: 0 });
          }
          var catData = categoryMap.get(t.category);
          catData.totalAmount += t.amount;
          catData.transactionCount++;
          var monthKey = new Date(t.transactionDate).toISOString().slice(0, 7);
          if (!monthlyMap.has(monthKey)) {
            monthlyMap.set(monthKey, { month: monthKey, totalSpend: 0, categoryBreakdown: [] });
          }
          monthlyMap.get(monthKey).totalSpend += t.amount;
        });
        var categorySpending = [];
        categoryMap.forEach(function(value) {
          value.percentage = totalSpend > 0 ? (value.totalAmount / totalSpend * 100).toFixed(2) : 0;
          categorySpending.push(value);
        });
        var monthlyTrends = [];
        monthlyMap.forEach(function(value) {
          monthlyTrends.push(value);
        });
        monthlyTrends.sort(function(a, b) { return a.month.localeCompare(b.month); });
        cachedAnalytics = {
          categorySpending: categorySpending,
          monthlyTrends: monthlyTrends
        };
        deferred.resolve(cachedAnalytics);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    self.clearCache = function() {
      cachedAnalytics = null;
    };
  }
})();