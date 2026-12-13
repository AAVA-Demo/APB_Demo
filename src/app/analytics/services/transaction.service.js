(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('TransactionService', ['AnalyticsRepository', '$q', '$cacheFactory', function(AnalyticsRepository, $q, $cacheFactory) {
      var cache = $cacheFactory('transactionCache', {
        capacity: 10
      });
      var CACHE_KEY_PREFIX = 'category_';
      var CACHE_DURATION = 300000;
      
      this.getCategorySpending = function(startDate, endDate) {
        var cacheKey = CACHE_KEY_PREFIX + startDate.getTime() + '_' + endDate.getTime();
        var cached = cache.get(cacheKey);
        
        if (cached && (Date.now() - cached.timestamp < CACHE_DURATION)) {
          return $q.resolve(cached.data);
        }
        
        return AnalyticsRepository.fetchTransactions(startDate, endDate)
          .then(function(transactions) {
            var categoryMap = {};
            var totalSpend = 0;
            
            transactions.forEach(function(txn) {
              if (!categoryMap[txn.category]) {
                categoryMap[txn.category] = {
                  category: txn.category,
                  totalSpend: 0,
                  transactionCount: 0,
                  percentage: 0
                };
              }
              categoryMap[txn.category].totalSpend += txn.amount;
              categoryMap[txn.category].transactionCount++;
              totalSpend += txn.amount;
            });
            
            var result = Object.keys(categoryMap).map(function(key) {
              var cat = categoryMap[key];
              cat.percentage = totalSpend > 0 ? (cat.totalSpend / totalSpend * 100).toFixed(2) : 0;
              return cat;
            });
            
            cache.put(cacheKey, {
              data: result,
              timestamp: Date.now()
            });
            
            return result;
          });
      };
      
      this.getMonthlyTrends = function(startDate, endDate) {
        return AnalyticsRepository.fetchTransactions(startDate, endDate)
          .then(function(transactions) {
            var monthMap = {};
            
            transactions.forEach(function(txn) {
              var date = new Date(txn.transactionDate);
              var monthKey = date.getFullYear() + '-' + (date.getMonth() + 1);
              
              if (!monthMap[monthKey]) {
                monthMap[monthKey] = 0;
              }
              monthMap[monthKey] += txn.amount;
            });
            
            return Object.keys(monthMap).map(function(key) {
              return {
                month: key,
                totalSpend: monthMap[key]
              };
            }).sort(function(a, b) {
              return a.month.localeCompare(b.month);
            });
          });
      };
    }]);
})();