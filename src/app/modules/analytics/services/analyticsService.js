(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('analyticsService', ['$q', 'transactionDataFactory', 'transactionCacheFactory', 'categorizationService', 'chartRenderService', function($q, transactionDataFactory, transactionCacheFactory, categorizationService, chartRenderService) {
      this.loadTransactions = function() {
        const cached = transactionCacheFactory.getCachedTransactions();
        if (cached) {
          return $q.resolve(cached);
        }
        return transactionDataFactory.fetchTransactions()
          .then(function(transactions) {
            const categorized = transactions.map(function(txn) {
              return categorizationService.categorize(txn);
            });
            const categoryData = aggregateByCategory(categorized);
            const result = {
              transactions: categorized,
              categoryData: categoryData
            };
            transactionCacheFactory.cacheTransactions(result);
            return result;
          });
      };
      function aggregateByCategory(transactions) {
        const categories = {};
        transactions.forEach(function(txn) {
          if (!categories[txn.category]) {
            categories[txn.category] = {
              category: txn.category,
              totalSpend: 0,
              transactionCount: 0
            };
          }
          categories[txn.category].totalSpend += txn.amount;
          categories[txn.category].transactionCount++;
        });
        const total = Object.values(categories).reduce(function(sum, cat) {
          return sum + cat.totalSpend;
        }, 0);
        Object.values(categories).forEach(function(cat) {
          cat.percentage = total > 0 ? ((cat.totalSpend / total) * 100).toFixed(2) : 0;
        });
        return Object.values(categories);
      }
    }]);
})();