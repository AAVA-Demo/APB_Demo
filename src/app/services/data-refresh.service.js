angular.module('creditCardApp').service('DataRefreshService', ['$interval', 'API_CONFIG', function($interval, API_CONFIG) {
  var service = this;
  var refreshPromise = null;
  service.startRefresh = function(callback, interval) {
    interval = interval || API_CONFIG.REFRESH_INTERVAL;
    if (refreshPromise) {
      service.stopRefresh();
    }
    refreshPromise = $interval(callback, interval);
    return refreshPromise;
  };
  service.stopRefresh = function() {
    if (refreshPromise) {
      $interval.cancel(refreshPromise);
      refreshPromise = null;
    }
  };
}]);