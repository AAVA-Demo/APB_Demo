(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('dataRefreshService', ['$interval', '$rootScope', dataRefreshService]);
  function dataRefreshService($interval, $rootScope) {
    let refreshInterval = null;
    this.startAutoRefresh = (callback, intervalMs = 30000) => {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
      refreshInterval = $interval(() => {
        callback();
        $rootScope.$broadcast('dataRefreshed', { timestamp: new Date() });
      }, intervalMs);
    };
    this.stopAutoRefresh = () => {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
  }
})();