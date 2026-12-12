(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardKpiService', ['CreditCardRepository', '$q', function(CreditCardRepository, $q) {
      this.calculateAggregatedKpis = function(cards) {
        const kpis = {
          totalLimit: 0,
          totalOutstanding: 0,
          totalAvailableCredit: 0
        };
        cards.forEach(function(card) {
          kpis.totalLimit += card.creditLimit || 0;
          kpis.totalOutstanding += card.outstandingBalance || 0;
          kpis.totalAvailableCredit += card.availableCredit || 0;
        });
        return kpis;
      };
    }]);
})();