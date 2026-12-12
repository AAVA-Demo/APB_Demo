(function() {
  'use strict';
  angular.module('app.analytics').service('AnalyticsService', ['TransactionDataFactory', 'CategorizationService', 'DataAggregationService', '$q', function(TransactionDataFactory, CategorizationService, DataAggregationService, $q) {
    var self = this;
    self.getSpendingAnalytics = function() {
      var deferred = $q.defer();
      TransactionDataFactory.fetchTransactions().then(function(transactions) {
        var categorized = CategorizationService.categorizeTransactions(transactions);
        var analytics = DataAggregationService.aggregateData(categorized);
        deferred.resolve(analytics);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();