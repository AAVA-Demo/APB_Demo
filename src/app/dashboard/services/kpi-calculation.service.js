(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('KPICalculationService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      var self = this;
      
      self.calculateKPIs = function(userId) {
        return CreditCardDataService.getAllCards(userId).then(function(cards) {
          var kpis = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cardCount: cards.length,
            lastUpdated: new Date().toISOString()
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