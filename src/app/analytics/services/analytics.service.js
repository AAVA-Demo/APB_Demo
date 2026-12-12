(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsService', ['$q', '$cacheFactory', 'TransactionDataFactory', AnalyticsService]);
  function AnalyticsService($q, $cacheFactory, TransactionDataFactory) {
    var self = this;
    var cache = $cacheFactory('analyticsCache');
    var CACHE_TTL = 5 * 60 * 1000;
    var CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.getSpendingAnalytics = function(months) {
      var cacheKey = 'analytics_' + months;
      var cached = cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return $q.resolve(cached.data);
      }
      return TransactionDataFactory.fetchTransactionsByPeriod(months)
        .then(function(transactions) {
          var analytics = self.aggregateTransactions(transactions, months);
          cache.put(cacheKey, {data: analytics, timestamp: Date.now()});
          return analytics;
        });
    };
    self.aggregateTransactions = function(transactions, months) {
      var categoryBreakdown = self.calculateCategoryBreakdown(transactions);
      var monthlyTrends = self.calculateMonthlyTrends(transactions, months);
      var totalSpend = transactions.reduce(function(sum, t) { return sum + (t.amount || 0); }, 0);
      var topCategory = categoryBreakdown.length > 0 ? categoryBreakdown[0].category : 'N/A';
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - months);
      return {
        categoryBreakdown: categoryBreakdown,
        monthlyTrends: monthlyTrends,
        topCategory: topCategory,
        totalSpend: totalSpend,
        period: {startDate: startDate, endDate: endDate}
      };
    };
    self.calculateCategoryBreakdown = function(transactions) {
      var categoryTotals = {};
      CATEGORIES.forEach(function(cat) {
        categoryTotals[cat] = 0;
      });
      transactions.forEach(function(t) {
        var cat = t.category || 'Miscellaneous';
        if (!categoryTotals.hasOwnProperty(cat)) {
          categoryTotals[cat] = 0;
        }
        categoryTotals[cat] += t.amount || 0;
      });
      var total = Object.keys(categoryTotals).reduce(function(sum, key) {
        return sum + categoryTotals[key];
      }, 0);
      var breakdown = Object.keys(categoryTotals).map(function(cat) {
        return {
          category: cat,
          total: categoryTotals[cat],
          percentage: total > 0 ? (categoryTotals[cat] / total * 100).toFixed(1) : 0
        };
      });
      return breakdown.sort(function(a, b) { return b.total - a.total; });
    };
    self.calculateMonthlyTrends = function(transactions, months) {
      var monthlyTotals = {};
      transactions.forEach(function(t) {
        var date = new Date(t.date);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthlyTotals[monthKey]) {
          monthlyTotals[monthKey] = 0;
        }
        monthlyTotals[monthKey] += t.amount || 0;
      });
      var trends = Object.keys(monthlyTotals).sort().map(function(key) {
        return {
          month: key,
          total: monthlyTotals[key]
        };
      });
      return trends;
    };
  }
})();