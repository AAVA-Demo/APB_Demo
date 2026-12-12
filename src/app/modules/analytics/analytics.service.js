(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('analyticsService', ['$q', 'transactionDataFactory', '$cacheFactory', function($q, transactionDataFactory, $cacheFactory) {
      var vm = this;
      var cache = $cacheFactory('analyticsCache');
      var CACHE_KEY = 'spendingAnalytics';
      var CACHE_TTL = 300000;
      vm.getSpendingAnalytics = function() {
        var cachedData = cache.get(CACHE_KEY);
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 12);
        var startDateStr = startDate.toISOString().split('T')[0];
        var endDateStr = endDate.toISOString().split('T')[0];
        return transactionDataFactory.fetchTransactions(startDateStr, endDateStr)
          .then(function(transactions) {
            var categoryMap = new Map();
            var monthlyMap = new Map();
            var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
            categories.forEach(function(cat) {
              categoryMap.set(cat, new SpendingCategory(cat));
            });
            var totalSpend = 0;
            transactions.forEach(function(txn) {
              var category = categoryMap.get(txn.category);
              if (category) {
                category.addTransaction(txn.amount);
                totalSpend += txn.amount;
              }
              var monthKey = txn.transactionDate.toISOString().substring(0, 7);
              if (!monthlyMap.has(monthKey)) {
                monthlyMap.set(monthKey, 0);
              }
              monthlyMap.set(monthKey, monthlyMap.get(monthKey) + txn.amount);
            });
            categoryMap.forEach(function(category) {
              category.calculatePercentage(totalSpend);
            });
            var categoryData = Array.from(categoryMap.values());
            var trendData = Array.from(monthlyMap.entries())
              .map(function(entry) {
                return { month: entry[0], totalSpend: entry[1] };
              })
              .sort(function(a, b) {
                return a.month.localeCompare(b.month);
              });
            var analyticsData = {
              categoryData: categoryData,
              trendData: trendData,
              transactions: transactions
            };
            cache.put(CACHE_KEY, analyticsData);
            setTimeout(function() {
              cache.remove(CACHE_KEY);
            }, CACHE_TTL);
            return analyticsData;
          });
      };
    }]);
})();