(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      const self = this;
      self.getKPIs = function() {
        return CreditCardDataService.getAllCards().then(function(cards) {
          const kpis = {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date()
          };
          cards.forEach(function(card) {
            kpis.monthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.availableCredit += card.availableCredit || 0;
            kpis.outstandingAmount += card.outstandingBalance || 0;
          });
          return kpis;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();