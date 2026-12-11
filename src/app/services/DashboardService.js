(function() {
  'use strict';
  angular.module('creditCardApp').service('DashboardService', ['KPIAggregationService', 'CreditCardFactory', '$q', '$interval', function(KPIAggregationService, CreditCardFactory, $q, $interval) {
    var self = this;
    this.loadKPIData = function(userId) {
      return KPIAggregationService.aggregateKPIs(userId);
    };
    this.startAutoRefresh = function(userId, callback) {
      return $interval(function() {
        self.loadKPIData(userId).then(callback);
      }, 30000);
    };
    this.stopAutoRefresh = function(intervalPromise) {
      if (intervalPromise) {
        $interval.cancel(intervalPromise);
      }
    };
  }]);
})();