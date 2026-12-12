(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsProcessingService', ['TransactionApiFactory', 'TransactionCategorizationService', '$q', function(TransactionApiFactory, TransactionCategorizationService, $q) {
      this.fetchAnalytics = function() {
        const deferred = $q.defer();
        TransactionApiFactory.getTransactions().then(function(transactions) {
          const categorizedTransactions = TransactionCategorizationService.categorize(transactions);
          const categoryData = computeCategorySpend(categorizedTransactions);
          const trendData = computeMonthlyTrend(categorizedTransactions);
          deferred.resolve({
            categoryData: categoryData,
            trendData: trendData
          });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      function computeCategorySpend(transactions) {
        const categoryMap = {};
        let totalSpend = 0;
        transactions.forEach(function(t) {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = 0;
          }
          categoryMap[t.category] += t.amount;
          totalSpend += t.amount;
        });
        return Object.keys(categoryMap).map(function(cat) {
          return {
            categoryName: cat,
            totalAmount: categoryMap[cat],
            percentage: totalSpend > 0 ? (categoryMap[cat] / totalSpend * 100).toFixed(1) : 0
          };
        }).sort(function(a, b) {
          return b.totalAmount - a.totalAmount;
        });
      }
      function computeMonthlyTrend(transactions) {
        const monthMap = {};
        transactions.forEach(function(t) {
          const date = new Date(t.date);
          const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = 0;
          }
          monthMap[monthKey] += t.amount;
        });
        const sortedMonths = Object.keys(monthMap).sort();
        return sortedMonths.slice(-12).map(function(month) {
          return {
            month: month,
            totalSpend: monthMap[month]
          };
        });
      }
    }]);
})();