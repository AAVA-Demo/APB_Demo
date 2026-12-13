(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('kpiAggregationService', ['creditCardDataFactory', function(creditCardDataFactory) {
      var service = this;
      service.getKPIs = function() {
        return creditCardDataFactory.fetchAllCards().then(function(cards) {
          var kpis = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cardCount: cards.length,
            lastUpdated: new Date()
          };
          cards.forEach(function(card) {
            kpis.totalMonthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.totalAvailableCredit += card.availableCredit || 0;
            kpis.totalOutstanding += card.outstandingAmount || 0;
          });
          return kpis;
        });
      };
    }]);
})();