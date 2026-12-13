(function() {
  'use strict';
  angular.module('creditCard.dashboard').service('KpiCalculationService', KpiCalculationService);
  KpiCalculationService.$inject = ['CardDataApiService', '$q'];
  function KpiCalculationService(CardDataApiService, $q) {
    this.calculateKpis = function(userId) {
      return CardDataApiService.getAllCards(userId).then(function(cards) {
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
          kpis.outstandingAmount += card.currentBalance || 0;
        });
        return kpis;
      }).catch(function(error) {
        console.error('KPI calculation error:', error);
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
      });
    };
  }
})();