(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsService', ['TransactionDataService', 'CategorizationService', 'DataAnalyticsService', 'AuthFactory', function(TransactionDataService, CategorizationService, DataAnalyticsService, AuthFactory) {
      this.loadAnalytics = function(dateRange) {
        var userId = AuthFactory.getUserId();
        if (!userId) {
          return Promise.reject('User not authenticated');
        }
        return TransactionDataService.getTransactions(userId, dateRange).then(function(transactions) {
          var categorized = CategorizationService.categorizeTransactions(transactions);
          return DataAnalyticsService.aggregateSpendingData(categorized);
        });
      };
    }]);
})();