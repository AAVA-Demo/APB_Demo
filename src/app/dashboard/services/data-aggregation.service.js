(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DataAggregationService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      this.getDashboardData = function() {
        return CreditCardDataService.getAllCards()
          .then(function(cards) {
            const kpis = {
              monthlySpend: 0,
              totalCreditLimit: 0,
              availableCredit: 0,
              outstandingAmount: 0
            };
            cards.forEach(function(card) {
              kpis.monthlySpend += card.monthlySpend || 0;
              kpis.totalCreditLimit += card.creditLimit || 0;
              kpis.availableCredit += card.availableCredit || 0;
              kpis.outstandingAmount += card.outstandingAmount || 0;
            });
            return {
              kpis: kpis,
              cards: cards
            };
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();