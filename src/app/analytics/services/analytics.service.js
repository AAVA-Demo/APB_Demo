(function() {
  'use strict';
  angular.module('analytics.module')
    .service('AnalyticsService', ['$http', '$q', 'TransactionDataFactory', 'CategorizationService', 'AnalyticsEngineService', AnalyticsService]);
  function AnalyticsService($http, $q, TransactionDataFactory, CategorizationService, AnalyticsEngineService) {
    this.getSpendingAnalytics = function(months) {
      months = months || 12;
      return TransactionDataFactory.getTransactions(months).then(function(transactions) {
        const categorized = CategorizationService.categorizeTransactions(transactions);
        const trends = AnalyticsEngineService.calculateTrends(categorized);
        return trends;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.filterByCategory = function(transactions, category) {
      return transactions.filter(function(txn) {
        return txn.category === category;
      });
    };
  }
})();