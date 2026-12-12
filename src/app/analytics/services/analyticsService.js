(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsService', ['TransactionDataFactory', 'CategorizationService', '$q', function(TransactionDataFactory, CategorizationService, $q) {
      let cachedData = null;
      let cacheKey = null;
      const CACHE_DURATION = 300000;
      this.getCategorySpends = function(cardId, period) {
        const key = cardId + '_' + period;
        if (cachedData && cacheKey === key && cachedData.timestamp && (Date.now() - cachedData.timestamp < CACHE_DURATION)) {
          return $q.resolve(angular.copy(cachedData.result));
        }
        const filters = { cardId: cardId, period: period };
        return TransactionDataFactory.fetchTransactions(filters).then(function(transactions) {
          transactions.forEach(function(txn) {
            if (!txn.category) {
              txn.category = CategorizationService.categorize(txn);
            }
          });
          const categoryMap = {};
          const monthMap = {};
          let totalSpend = 0;
          transactions.forEach(function(txn) {
            const category = txn.category;
            if (!categoryMap[category]) {
              categoryMap[category] = { category: category, totalSpend: 0, transactionCount: 0 };
            }
            categoryMap[category].totalSpend += txn.amount;
            categoryMap[category].transactionCount += 1;
            totalSpend += txn.amount;
            const monthKey = txn.transactionDate.getFullYear() + '-' + String(txn.transactionDate.getMonth() + 1).padStart(2, '0');
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
            }
            monthMap[monthKey].totalSpend += txn.amount;
            if (!monthMap[monthKey].categoryBreakdown[category]) {
              monthMap[monthKey].categoryBreakdown[category] = { category: category, totalSpend: 0, transactionCount: 0 };
            }
            monthMap[monthKey].categoryBreakdown[category].totalSpend += txn.amount;
            monthMap[monthKey].categoryBreakdown[category].transactionCount += 1;
          });
          const categorySpends = Object.keys(categoryMap).map(function(cat) {
            const data = categoryMap[cat];
            data.totalSpend = parseFloat(data.totalSpend.toFixed(2));
            data.percentage = totalSpend > 0 ? parseFloat(((data.totalSpend / totalSpend) * 100).toFixed(2)) : 0;
            return data;
          }).sort(function(a, b) { return b.totalSpend - a.totalSpend; });
          const monthlyTrends = Object.keys(monthMap).map(function(month) {
            const data = monthMap[month];
            data.totalSpend = parseFloat(data.totalSpend.toFixed(2));
            data.categoryBreakdown = Object.keys(data.categoryBreakdown).map(function(cat) {
              const catData = data.categoryBreakdown[cat];
              catData.totalSpend = parseFloat(catData.totalSpend.toFixed(2));
              return catData;
            });
            return data;
          }).sort(function(a, b) { return a.month.localeCompare(b.month); });
          const result = { categorySpends: categorySpends, monthlyTrends: monthlyTrends };
          cachedData = { result: result, timestamp: Date.now() };
          cacheKey = key;
          return angular.copy(result);
        });
      };
      this.invalidateCache = function() {
        cachedData = null;
        cacheKey = null;
      };
    }]);
})();