(function() {
  'use strict';
  angular.module('creditCardApp').service('RefreshService', ['$interval', 'KPIAggregationService', 'KPI_CONFIG', function($interval, KPIAggregationService, KPI_CONFIG) {
    let refreshPromise = null;
    this.startRefresh = function(callback) {
      this.stopRefresh();
      refreshPromise = $interval(function() {
        KPIAggregationService.getKPIs().then(callback);
      }, KPI_CONFIG.refreshInterval);
      return refreshPromise;
    };
    this.stopRefresh = function() {
      if (refreshPromise) {
        $interval.cancel(refreshPromise);
        refreshPromise = null;
      }
    };
  }]);
})();