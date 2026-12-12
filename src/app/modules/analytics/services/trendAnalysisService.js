(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('trendAnalysisService', ['transactionDataFactory', function(transactionDataFactory) {
      var self = this;
      self.calculateTrends = function(monthlyData) {
        if (monthlyData.length < 2) {
          return {trend: 'neutral', percentageChange: 0};
        }
        var latest = monthlyData[monthlyData.length - 1].totalSpend;
        var previous = monthlyData[monthlyData.length - 2].totalSpend;
        var percentageChange = previous > 0 ? ((latest - previous) / previous * 100).toFixed(2) : 0;
        var trend = percentageChange > 0 ? 'up' : percentageChange < 0 ? 'down' : 'neutral';
        return {trend: trend, percentageChange: percentageChange};
      };
    }]);
})();