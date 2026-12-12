(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryAnalyticsService', ['TransactionCategorizationService', 'AnalyticsEngineFactory', 'TransactionDataFactory', '$cacheFactory', function(TransactionCategorizationService, AnalyticsEngineFactory, TransactionDataFactory, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('categoryAnalyticsCache');
      self.getCategorySpending = function(filterCriteria) {
        const cacheKey = JSON.stringify(filterCriteria || {});
        const cachedData = cache.get(cacheKey);
        if (cachedData) {
          return Promise.resolve(cachedData);
        }
        return TransactionDataFactory.fetchTransactions(filterCriteria).then(function(transactions) {
          const categorized = TransactionCategorizationService.categorizeTransactions(transactions);
          const categoryData = AnalyticsEngineFactory.aggregateByCategory(categorized);
          cache.put(cacheKey, categoryData);
          return categoryData;
        });
      };
      self.getMonthlyTrends = function() {
        return Promise.resolve([
          { month: 'Sep 2023', totalSpend: 32000 },
          { month: 'Oct 2023', totalSpend: 35000 },
          { month: 'Nov 2023', totalSpend: 33500 },
          { month: 'Dec 2023', totalSpend: 40000 },
          { month: 'Jan 2024', totalSpend: 38500 }
        ]);
      };
    }]);
})();