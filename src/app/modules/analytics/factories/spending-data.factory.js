(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('SpendingDataFactory', SpendingDataFactory);
  SpendingDataFactory.$inject = [];
  function SpendingDataFactory() {
    return {
      transformForChart: function(rawData) {
        if (!rawData) return null;
        var trendChart = {
          labels: [],
          data: [],
          type: 'line'
        };
        if (rawData.monthlyTrends) {
          rawData.monthlyTrends.forEach(function(item) {
            trendChart.labels.push(item.month);
            trendChart.data.push(item.totalSpend);
          });
        }
        var categoryChart = {
          labels: [],
          data: [],
          type: 'pie'
        };
        if (rawData.categoryBreakdown) {
          rawData.categoryBreakdown.forEach(function(item) {
            categoryChart.labels.push(item.category);
            categoryChart.data.push(item.amount);
          });
        }
        return {
          trendChart: trendChart,
          categoryChart: categoryChart,
          categoryBreakdown: rawData.categoryBreakdown || []
        };
      }
    };
  }
})();