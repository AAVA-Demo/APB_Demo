(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('chartRenderService', [function() {
      this.prepareCategoryChartData = function(categoryData) {
        return {
          labels: categoryData.map(function(cat) { return cat.category; }),
          data: categoryData.map(function(cat) { return cat.totalSpend; }),
          options: {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
              display: true,
              position: 'bottom'
            }
          }
        };
      };
      this.prepareTrendChartData = function(trendData) {
        return {
          labels: trendData.map(function(trend) { return trend.month; }),
          data: [trendData.map(function(trend) { return trend.totalSpend; })],
          series: ['Monthly Spend'],
          options: {
            responsive: true,
            maintainAspectRatio: false
          }
        };
      };
    }]);
})();