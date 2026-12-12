(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$q', 'TransactionDataFactory', 'CategorizationService', 'SpendingInsightModel', function($q, TransactionDataFactory, CategorizationService, SpendingInsightModel) {
      let cachedInsights = null;
      let cacheTimestamp = null;
      const CACHE_DURATION = 5 * 60 * 1000;
      this.getSpendingInsights = function(filters) {
        const now = Date.now();
        if (cachedInsights && cacheTimestamp && (now - cacheTimestamp) < CACHE_DURATION && !filters) {
          return $q.resolve(cachedInsights);
        }
        return $q.all({
          transactions: TransactionDataFactory.fetchTransactions(filters),
          categorized: CategorizationService.getCategorizedData(filters)
        }).then(function(results) {
          const categorized = results.categorized;
          const totalSpend = categorized.reduce((sum, cat) => sum + cat.amount, 0);
          categorized.forEach(cat => {
            cat.percentage = totalSpend > 0 ? (cat.amount / totalSpend * 100).toFixed(2) : 0;
          });
          const insight = new SpendingInsightModel.SpendingInsight({
            categoryBreakdown: categorized,
            monthlyTrend: results.transactions.monthlyTrend || [],
            cardWiseSpend: results.transactions.cardWiseSpend || [],
            totalSpend: totalSpend,
            period: filters && filters.period ? filters.period : 'Last 6 months'
          });
          if (!filters) {
            cachedInsights = insight;
            cacheTimestamp = now;
          }
          return insight;
        });
      };
    }]);
})();