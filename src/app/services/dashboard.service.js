(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardService', ['AnalyticsService', function(AnalyticsService) {
      this.getAggregatedMetrics = function(filters) {
        return AnalyticsService.getCategorySpending(filters);
      };
    }]);
})();