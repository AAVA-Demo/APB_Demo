(function() {
  'use strict';
  angular.module('app.dashboard')
    .factory('DashboardRefreshFactory', ['$interval', 'KPIAggregationService', function($interval, KPIAggregationService) {
      let refreshInterval = null;
      const REFRESH_INTERVAL_MS = 60000;
      
      return {
        startAutoRefresh: function(callback) {
          this.stopAutoRefresh();
          refreshInterval = $interval(function() {
            KPIAggregationService.getAggregatedKPIs().then(function(data) {
              if (callback && typeof callback === 'function') {
                callback(data);
              }
            });
          }, REFRESH_INTERVAL_MS);
          return refreshInterval;
        },
        
        stopAutoRefresh: function() {
          if (refreshInterval) {
            $interval.cancel(refreshInterval);
            refreshInterval = null;
          }
        },
        
        manualRefresh: function() {
          return KPIAggregationService.getAggregatedKPIs();
        }
      };
    }]);
})();