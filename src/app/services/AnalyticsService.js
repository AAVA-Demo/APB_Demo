(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['$http', '$q', 'TransactionFactory', '$cacheFactory', function($http, $q, TransactionFactory, $cacheFactory) {
    var cache = $cacheFactory('analyticsCache');
    this.getSpendingData = function(userId, dateRange) {
      var cacheKey = userId + '_' + JSON.stringify(dateRange);
      var cachedData = cache.get(cacheKey);
      if (cachedData) {
        return $q.resolve(cachedData);
      }
      var deferred = $q.defer();
      TransactionFactory.fetchTransactions(userId, dateRange).then(function(transactions) {
        var spendingData = processTransactions(transactions, userId);
        cache.put(cacheKey, spendingData);
        deferred.resolve(spendingData);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    function processTransactions(transactions, userId) {
      var categories = {};
      var monthlyTrends = {};
      var totalSpending = 0;
      transactions.forEach(function(txn) {
        var cat = txn.category;
        if (!categories[cat]) {
          categories[cat] = { categoryName: cat, totalSpent: 0, transactionCount: 0, percentageOfTotal: 0 };
        }
        categories[cat].totalSpent += txn.amount;
        categories[cat].transactionCount++;
        totalSpending += txn.amount;
        var monthKey = txn.date.substring(0, 7);
        if (!monthlyTrends[monthKey]) {
          monthlyTrends[monthKey] = { month: monthKey, totalSpent: 0, categoryBreakdown: {} };
        }
        monthlyTrends[monthKey].totalSpent += txn.amount;
        if (!monthlyTrends[monthKey].categoryBreakdown[cat]) {
          monthlyTrends[monthKey].categoryBreakdown[cat] = 0;
        }
        monthlyTrends[monthKey].categoryBreakdown[cat] += txn.amount;
      });
      Object.keys(categories).forEach(function(cat) {
        categories[cat].percentageOfTotal = (categories[cat].totalSpent / totalSpending) * 100;
      });
      return {
        userId: userId,
        monthYear: new Date().toISOString().substring(0, 7),
        categories: Object.values(categories),
        monthlyTrends: Object.values(monthlyTrends),
        totalSpending: totalSpending,
        lastUpdated: new Date()
      };
    }
  }]);
})();