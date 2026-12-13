(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
    this.getKPIs = function() {
      return CreditCardDataService.getAllCardSummaries().then(function(cards) {
        const kpis = {
          monthlySpend: cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0),
          totalCreditLimit: cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0),
          outstandingAmount: cards.reduce((sum, card) => sum + (card.currentBalance || 0), 0),
          availableCredit: 0,
          lastUpdated: new Date()
        };
        kpis.availableCredit = kpis.totalCreditLimit - kpis.outstandingAmount;
        return kpis;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();