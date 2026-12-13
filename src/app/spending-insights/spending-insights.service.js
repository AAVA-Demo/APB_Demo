(function() {
  'use strict';
  angular.module('spendingInsights.module').service('SpendingInsightsService', ['AnalyticsEngineService', 'CategorizationFactory', 'TransactionDataFactory', '$q', function(AnalyticsEngineService, CategorizationFactory, TransactionDataFactory, $q) {
    var self = this;
    self.getSpendingInsights = function(userId, dateRange, filters) {
      return CategorizationFactory.getCategorizedTransactions(userId, dateRange).then(function() {
        return TransactionDataFactory.getTransactions(['card1', 'card2', 'card3'], 1, 1000, filters);
      }).then(function(data) {
        return AnalyticsEngineService.calculateInsights(data.transactions);
      });
    };
  }]);
})();