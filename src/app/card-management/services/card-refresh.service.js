(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardRefreshService', ['$interval', 'CardRepositoryService', function($interval, CardRepositoryService) {
      const self = this;
      let refreshInterval = null;
      self.startRefresh = function(callback) {
        if (refreshInterval) {
          self.stopRefresh();
        }
        refreshInterval = $interval(function() {
          CardRepositoryService.invalidateCache();
          if (callback) {
            callback();
          }
        }, 5000);
      };
      self.stopRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();