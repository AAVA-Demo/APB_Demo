(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsService', ['AnalyticsEngineService', 'TransactionService', 'CategoryService', '$q', function(AnalyticsEngineService, TransactionService, CategoryService, $q) {
      var self = this;
      self.loadAnalytics = function(months) {
        return AnalyticsEngineService.getSpendingData(months)
          .then(function(data) {
            return self.formatForCharts(data);
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.formatForCharts = function(data) {
        if (!data || !data.categorySpending) {
          return {
            categoryChart: { labels: [], data: [], colors: [] },
            monthlyTrend: { labels: [], data: [] },
            categorySpending: []
          };
        }
        var categoryLabels = [];
        var categoryData = [];
        var categoryColors = [];
        angular.forEach(data.categorySpending, function(item) {
          categoryLabels.push(item.category);
          categoryData.push(item.totalAmount);
          categoryColors.push(CategoryService.getCategoryColor(item.category));
        });
        var monthlyLabels = [];
        var monthlyData = [];
        if (data.monthlyTrends) {
          angular.forEach(data.monthlyTrends, function(item) {
            monthlyLabels.push(item.month);
            monthlyData.push(item.totalSpend);
          });
        }
        return {
          categoryChart: {
            labels: categoryLabels,
            data: categoryData,
            colors: categoryColors
          },
          monthlyTrend: {
            labels: monthlyLabels,
            data: monthlyData
          },
          categorySpending: data.categorySpending || [],
          monthlyTrends: data.monthlyTrends || []
        };
      };
      self.getTransactionsByCategory = function(category, dateRange) {
        return TransactionService.getTransactionsByCategory(category, dateRange);
      };
    }]);
})();