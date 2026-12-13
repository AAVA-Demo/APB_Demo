(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('AnalyticsService', ['ApiService', 'CategoryMapperFactory', '$q', function(ApiService, CategoryMapperFactory, $q) {
      var cachedData = null;
      var cacheTimestamp = null;
      var CACHE_DURATION = 300000;
      this.getSpendingData = function(dateRange) {
        var deferred = $q.defer();
        var now = new Date().getTime();
        if (cachedData && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
          deferred.resolve(cachedData);
          return deferred.promise;
        }
        ApiService.fetchTransactions(dateRange)
          .then(function(response) {
            var transactions = response.data;
            var categorizedTransactions = CategoryMapperFactory.categorizeTransactions(transactions);
            var monthlyTrends = aggregateByMonth(categorizedTransactions);
            var categorySpending = aggregateByCategory(categorizedTransactions);
            var result = {
              monthlyTrends: monthlyTrends,
              categorySpending: categorySpending,
              transactions: categorizedTransactions
            };
            cachedData = result;
            cacheTimestamp = now;
            deferred.resolve(result);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      function aggregateByMonth(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.transactionDate);
          var key = date.getFullYear() + '-' + (date.getMonth() + 1);
          if (!monthMap[key]) {
            monthMap[key] = {month: date.toLocaleString('default', {month: 'short'}), year: date.getFullYear(), totalSpend: 0};
          }
          monthMap[key].totalSpend += txn.amount;
        });
        return Object.keys(monthMap).map(function(key) {
          return monthMap[key];
        }).sort(function(a, b) {
          return (a.year * 12 + parseInt(a.month)) - (b.year * 12 + parseInt(b.month));
        });
      }
      function aggregateByCategory(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0};
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          total += txn.amount;
        });
        return Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = total > 0 ? (cat.totalAmount / total * 100) : 0;
          return cat;
        }).sort(function(a, b) {
          return b.totalAmount - a.totalAmount;
        });
      }
    }]);
})();