(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', ['CreditCardService', '$q', function(CreditCardService, $q) {
    this.getKPIs = function() {
      return CreditCardService.getMockCardSummaries().then(function(summaries) {
        const kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
        summaries.forEach(function(card) {
          kpis.monthlySpend += card.currentMonthSpend;
          kpis.totalCreditLimit += card.creditLimit;
          kpis.availableCredit += card.availableCredit;
          kpis.outstandingAmount += card.balance;
        });
        return kpis;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();