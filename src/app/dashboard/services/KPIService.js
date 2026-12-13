(function() {
  'use strict';
  angular.module('dashboard')
    .service('KPIService', ['$q', 'CreditCardDataFactory', 'TransactionProcessingFactory', function($q, CreditCardDataFactory, TransactionProcessingFactory) {
      this.getKPIDashboard = function() {
        return $q.all({
          cardSummary: CreditCardDataFactory.fetchCardSummary(),
          monthlySpend: TransactionProcessingFactory.fetchMonthlySpend()
        }).then(function(results) {
          return {
            monthlySpend: results.monthlySpend,
            totalCreditLimit: results.cardSummary.totalLimit,
            availableCredit: results.cardSummary.totalAvailable,
            outstandingAmount: results.cardSummary.totalOutstanding,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();