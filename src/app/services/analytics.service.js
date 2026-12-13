(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['TransactionFactory', '$q', function(TransactionFactory, $q) {
      var vm = this;
      var cachedData = null;
      var cacheTime = null;
      var CACHE_DURATION = 300000;
      vm.getSpendingAnalytics = function(forceRefresh) {
        var deferred = $q.defer();
        if (!forceRefresh && cachedData && cacheTime && (Date.now() - cacheTime < CACHE_DURATION)) {
          deferred.resolve(cachedData);
          return deferred.promise;
        }
        TransactionFactory.getCategorizedTransactions().then(function(data) {
          var currentMonthSpending = [];
          var monthlyTrends = [];
          var totalSpend = 0;
          var topCategory = '';
          var maxCategorySpend = 0;
          if (data.currentMonth) {
            angular.forEach(data.currentMonth, function(item) {
              var percentage = data.totalCurrentMonth > 0 ? (item.amount / data.totalCurrentMonth) * 100 : 0;
              currentMonthSpending.push({
                category: item.category,
                amount: item.amount,
                percentage: percentage,
                transactionCount: item.transactionCount || 0
              });
              totalSpend += item.amount;
              if (item.amount > maxCategorySpend) {
                maxCategorySpend = item.amount;
                topCategory = item.category;
              }
            });
          }
          if (data.trends) {
            monthlyTrends = data.trends;
          }
          var analyticsData = {
            currentMonthSpending: currentMonthSpending,
            monthlyTrends: monthlyTrends,
            topCategory: topCategory,
            totalSpend: totalSpend
          };
          cachedData = analyticsData;
          cacheTime = Date.now();
          deferred.resolve(analyticsData);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();