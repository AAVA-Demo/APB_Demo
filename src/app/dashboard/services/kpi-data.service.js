(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('KpiDataService', ['$q', 'CreditCardService', 'TransactionService', 'KpiCalculatorFactory', function($q, CreditCardService, TransactionService, KpiCalculatorFactory) {
      this.getKpiMetrics = function() {
        return $q.all({
          cards: CreditCardService.fetchCreditCards(),
          transactions: TransactionService.fetchTransactions()
        }).then(function(results) {
          return KpiCalculatorFactory.calculateKpis(results.cards, results.transactions);
        });
      };
    }]);
})();