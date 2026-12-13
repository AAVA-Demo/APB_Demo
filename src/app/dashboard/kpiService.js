(function() {
  'use strict';
  angular.module('dashboardModule').service('KPIService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
    var self = this;
    self.getKPIs = function() {
      return CreditCardDataFactory.fetchCardSummary().then(function(cardSummaries) {
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
        if (cardSummaries && cardSummaries.length > 0) {
          cardSummaries.forEach(function(card) {
            kpis.monthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.outstandingAmount += card.currentBalance || 0;
          });
          kpis.availableCredit = kpis.totalCreditLimit - kpis.outstandingAmount;
        }
        return kpis;
      });
    };
  }]);
})();