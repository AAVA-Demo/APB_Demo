(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', '$cacheFactory', 'CategorizationService', AnalyticsService]);
  function AnalyticsService($http, $q, $cacheFactory, CategorizationService) {
    var cache = $cacheFactory('analyticsCache');
    var service = {
      getSpendingAnalytics: getSpendingAnalytics
    };
    return service;
    function getSpendingAnalytics(months) {
      var cacheKey = 'analytics_' + months;
      var cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get('/api/transactions', { params: { period: months + 'months' } })
        .then(function(response) {
          var transactions = response.data;
          var categorized = CategorizationService.categorizeTransactions(transactions);
          var analytics = aggregateAnalytics(categorized);
          cache.put(cacheKey, analytics);
          return analytics;
        })
        .catch(function(error) {
          console.error('Error fetching analytics:', error);
          return $q.reject(error);
        });
    }
    function aggregateAnalytics(transactions) {
      var categoryMap = {};
      var monthMap = {};
      var totalSpend = 0;
      angular.forEach(transactions, function(txn) {
        var cat = txn.category || 'Miscellaneous';
        var month = txn.date ? txn.date.slice(0, 7) : '';
        if (!categoryMap[cat]) {
          categoryMap[cat] = { category: cat, amount: 0, transactionCount: 0 };
        }
        categoryMap[cat].amount += txn.amount;
        categoryMap[cat].transactionCount++;
        totalSpend += txn.amount;
        if (month) {
          if (!monthMap[month]) {
            monthMap[month] = { month: month, totalSpend: 0 };
          }
          monthMap[month].totalSpend += txn.amount;
        }
      });
      var categories = [];
      angular.forEach(categoryMap, function(cat) {
        cat.percentage = totalSpend > 0 ? (cat.amount / totalSpend) * 100 : 0;
        categories.push(cat);
      });
      var trends = [];
      angular.forEach(monthMap, function(trend) {
        trends.push(trend);
      });
      trends.sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
      return {
        categories: categories,
        trends: trends
      };
    }
  }
})();