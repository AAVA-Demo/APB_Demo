(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('DataRefreshFactory', DataRefreshFactory);
  DataRefreshFactory.$inject = ['$interval', '$rootScope'];
  function DataRefreshFactory($interval, $rootScope) {
    var refreshInterval = null;
    var factory = {
      startAutoRefresh: startAutoRefresh,
      stopAutoRefresh: stopAutoRefresh
    };
    return factory;
    function startAutoRefresh(callback, intervalMs) {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
      refreshInterval = $interval(function() {
        $rootScope.$broadcast('dataRefreshTriggered');
        if (callback) callback();
      }, intervalMs || 30000);
    }
    function stopAutoRefresh() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    }
  }
})();