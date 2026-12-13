(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsService', ['TransactionDataFactory', 'AnalyticsEngineService', '$q', function(TransactionDataFactory, AnalyticsEngineService, $q) {
    var self = this;
    this.getAnalyticsData = function(dateRange) {
      return TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions) {
        var analyticsData = AnalyticsEngineService.aggregateData(transactions);
        analyticsData.dateRange = dateRange;
        return analyticsData;
      }).catch(function(error) {
        console.error('Analytics service error:', error);
        return $q.reject(error);
      });
    };
  }]);
})();