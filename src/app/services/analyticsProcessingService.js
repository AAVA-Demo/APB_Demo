(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('AnalyticsProcessingService', [function() {
      this.prepareChartData = function(analyticsData) {
        return {
          categoryLabels: analyticsData.categoryWiseSpending.map(function(c) { return c.categoryName; }),
          categoryAmounts: analyticsData.categoryWiseSpending.map(function(c) { return c.totalAmount; }),
          categoryColors: analyticsData.categoryWiseSpending.map(function(c) { return c.color; }),
          monthLabels: analyticsData.monthlyTrends.map(function(m) { return m.month; }),
          monthAmounts: analyticsData.monthlyTrends.map(function(m) { return m.totalSpend; })
        };
      };
    }]);
})();