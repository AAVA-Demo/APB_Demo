(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('KpiAggregationService', ['CreditCardDataFactory', '$q', KpiAggregationService]);
  function KpiAggregationService(CreditCardDataFactory, $q) {
    this.getKpis = function() {
      return CreditCardDataFactory.fetchAllCards()
        .then(function(cards) {
          const kpiData = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0
          };
          cards.forEach(function(card) {
            kpiData.totalMonthlySpend += card.monthlySpend || 0;
            kpiData.totalCreditLimit += card.totalLimit || 0;
            kpiData.totalAvailableCredit += card.availableCredit || 0;
            kpiData.totalOutstanding += card.outstandingAmount || 0;
          });
          return kpiData;
        });
    };
  }
})();