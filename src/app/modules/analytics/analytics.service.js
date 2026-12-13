(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('AnalyticsService', ['$q', 'ApiService', function($q, ApiService) {
      var cache = {};
      var cacheTTL = 300000;
      
      function getAnalyticsData(timeRange) {
        var cacheKey = timeRange;
        if (cache[cacheKey] && cache[cacheKey].timestamp && (Date.now() - cache[cacheKey].timestamp < cacheTTL)) {
          return $q.resolve(cache[cacheKey].data);
        }
        
        var promises = {
          transactions: ApiService.get('/api/transactions?range=' + timeRange),
          trends: ApiService.get('/api/analytics/trends?range=' + timeRange)
        };
        
        return $q.all(promises)
          .then(function(results) {
            var transactions = results.transactions.data;
            var trends = results.trends.data;
            
            var categoryMap = {};
            var predefinedCategories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
            
            predefinedCategories.forEach(function(cat) {
              categoryMap[cat] = {category: cat, amount: 0, transactionCount: 0};
            });
            
            var totalAmount = 0;
            transactions.forEach(function(txn) {
              var cat = txn.category || 'Miscellaneous';
              if (categoryMap[cat]) {
                categoryMap[cat].amount += txn.amount;
                categoryMap[cat].transactionCount++;
                totalAmount += txn.amount;
              }
            });
            
            var categorySpends = Object.keys(categoryMap).map(function(key) {
              var cs = categoryMap[key];
              cs.percentage = totalAmount > 0 ? (cs.amount / totalAmount * 100) : 0;
              return cs;
            }).filter(function(cs) {
              return cs.amount > 0;
            });
            
            var analyticsData = {
              categorySpends: categorySpends,
              monthlyTrends: trends,
              predefinedCategories: predefinedCategories
            };
            
            cache[cacheKey] = {
              data: analyticsData,
              timestamp: Date.now()
            };
            
            return analyticsData;
          });
      }
      
      return {
        getAnalyticsData: getAnalyticsData
      };
    }]);
})();