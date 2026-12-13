(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['$q', 'CacheService', function($q, CacheService) {
    const self = this;
    const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.aggregateData = function(transactions) {
      const deferred = $q.defer();
      const cacheKey = 'analytics_' + JSON.stringify(transactions.map(t => t.id).sort());
      const cached = CacheService.get(cacheKey);
      if (cached) {
        deferred.resolve(cached);
        return deferred.promise;
      }
      const categorySpending = {};
      const monthlyTrends = {};
      const cardWiseSpending = {};
      CATEGORIES.forEach(cat => {
        categorySpending[cat] = { category: cat, amount: 0, percentage: 0, transactionCount: 0 };
      });
      let totalAmount = 0;
      transactions.forEach(t => {
        const amount = t.amount || 0;
        totalAmount += amount;
        const cat = t.category || 'Miscellaneous';
        if (categorySpending[cat]) {
          categorySpending[cat].amount += amount;
          categorySpending[cat].transactionCount++;
        }
        const monthKey = new Date(t.date).toISOString().substring(0, 7);
        if (!monthlyTrends[monthKey]) {
          monthlyTrends[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
        }
        monthlyTrends[monthKey].totalSpend += amount;
        if (!monthlyTrends[monthKey].categoryBreakdown[cat]) {
          monthlyTrends[monthKey].categoryBreakdown[cat] = 0;
        }
        monthlyTrends[monthKey].categoryBreakdown[cat] += amount;
        if (!cardWiseSpending[t.cardId]) {
          cardWiseSpending[t.cardId] = { cardId: t.cardId, cardName: t.cardName || 'Unknown', totalSpend: 0, categoryBreakdown: {} };
        }
        cardWiseSpending[t.cardId].totalSpend += amount;
        if (!cardWiseSpending[t.cardId].categoryBreakdown[cat]) {
          cardWiseSpending[t.cardId].categoryBreakdown[cat] = 0;
        }
        cardWiseSpending[t.cardId].categoryBreakdown[cat] += amount;
      });
      Object.keys(categorySpending).forEach(cat => {
        if (totalAmount > 0) {
          categorySpending[cat].percentage = ((categorySpending[cat].amount / totalAmount) * 100).toFixed(2);
        }
      });
      const result = {
        categorySpending: Object.values(categorySpending),
        monthlyTrends: Object.values(monthlyTrends).sort((a, b) => a.month.localeCompare(b.month)),
        cardWiseSpending: Object.values(cardWiseSpending)
      };
      CacheService.put(cacheKey, result);
      deferred.resolve(result);
      return deferred.promise;
    };
  }]);
})();