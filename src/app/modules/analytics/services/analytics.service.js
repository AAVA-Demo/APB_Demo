(function() {
  'use strict';
  angular.module('app.analytics')
    .service('AnalyticsService', ['AnalyticsEngineFactory', 'TransactionDataService', 'DashboardKPIService', 'CreditCardService', '$q', function(AnalyticsEngineFactory, TransactionDataService, DashboardKPIService, CreditCardService, $q) {
      var self = this;
      self.getSpendingAnalytics = function(userId, dateRange) {
        var deferred = $q.defer();
        var promises = {
          transactions: TransactionDataService.fetchTransactions(userId, dateRange),
          cards: CreditCardService.getCardMetadata(),
          kpis: DashboardKPIService.getKPIs(userId)
        };
        $q.all(promises).then(function(results) {
          var analytics = AnalyticsEngineFactory.processTransactions(results.transactions, results.cards);
          deferred.resolve(analytics);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();