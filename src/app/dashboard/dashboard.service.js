(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('DashboardService', ['KPIAggregatorService', 'CreditCardDataFactory', 'TransactionProcessingService', '$q', function(KPIAggregatorService, CreditCardDataFactory, TransactionProcessingService, $q) {
    var self = this;
    self.getKPIs = function() {
      return $q.all({
        cards: CreditCardDataFactory.getAllCards(),
        monthlySpend: TransactionProcessingService.getMonthlySpend()
      }).then(function(results) {
        return KPIAggregatorService.fetchAggregatedKPIs(results.cards, results.monthlySpend);
      });
    };
  }]);
})();