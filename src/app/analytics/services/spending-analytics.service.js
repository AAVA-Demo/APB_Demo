(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('SpendingAnalyticsService', SpendingAnalyticsService);
  SpendingAnalyticsService.$inject = ['TransactionCategorizationService', 'TransactionApiFactory', '$q'];
  function SpendingAnalyticsService(TransactionCategorizationService, TransactionApiFactory, $q) {
    var vm = this;
    var cache = {};
    vm.getCategorySpending = function(dateRange) {
      var cacheKey = (dateRange ? dateRange.startDate + '-' + dateRange.endDate : 'all');
      if (cache[cacheKey]) {
        return $q.resolve(cache[cacheKey]);
      }
      return TransactionApiFactory.fetchTransactions(dateRange).then(function(response) {
        var transactions = response.transactions || [];
        var categorized = TransactionCategorizationService.categorizeTransactions(transactions);
        var categoryMap = {};
        var totalSpent = 0;
        categorized.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalSpent: 0, transactionCount: 0};
          }
          categoryMap[txn.category].totalSpent += txn.amount;
          categoryMap[txn.category].transactionCount += 1;
          totalSpent += txn.amount;
        });
        var categories = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentageOfTotal = totalSpent > 0 ? (cat.totalSpent / totalSpent * 100).toFixed(2) : 0;
          return cat;
        }).sort(function(a, b) {
          return b.totalSpent - a.totalSpent;
        });
        var topCategory = categories.length > 0 ? categories[0].category : 'N/A';
        var summary = {
          categories: categories,
          totalSpent: totalSpent,
          dateRange: dateRange || {startDate: null, endDate: null},
          topCategory: topCategory
        };
        cache[cacheKey] = summary;
        return summary;
      });
    };
  }
})();