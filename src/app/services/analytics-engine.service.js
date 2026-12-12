(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('AnalyticsEngineService', ['$q', function($q) {
      var vm = this;
      vm.computeCategorySpending = function(transactions) {
        var deferred = $q.defer();
        var categoryMap = {};
        transactions.forEach(function(trans) {
          if (trans.transactionType === 'debit') {
            if (!categoryMap[trans.category]) {
              categoryMap[trans.category] = 0;
            }
            categoryMap[trans.category] += trans.amount;
          }
        });
        var result = {
          categorySpending: categoryMap,
          totalSpend: Object.keys(categoryMap).reduce(function(sum, key) {
            return sum + categoryMap[key];
          }, 0),
          transactionCount: transactions.length,
          topCategory: Object.keys(categoryMap).reduce(function(a, b) {
            return categoryMap[a] > categoryMap[b] ? a : b;
          }, '')
        };
        deferred.resolve(result);
        return deferred.promise;
      };
      vm.computeMonthlyTrends = function(transactions) {
        var deferred = $q.defer();
        var monthMap = {};
        transactions.forEach(function(trans) {
          if (trans.transactionType === 'debit') {
            var date = new Date(trans.transactionDate);
            var key = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            if (!monthMap[key]) {
              monthMap[key] = 0;
            }
            monthMap[key] += trans.amount;
          }
        });
        var trends = Object.keys(monthMap).sort().map(function(key) {
          return {month: key, amount: monthMap[key]};
        });
        deferred.resolve(trends);
        return deferred.promise;
      };
    }]);
})();