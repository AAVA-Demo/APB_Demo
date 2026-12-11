(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DashboardService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      var self = this;
      self.getKPIData = function(userId) {
        return CreditCardDataService.getAllCards(userId).then(function(cards) {
          return self.aggregateKPIs(cards);
        });
      };
      self.aggregateKPIs = function(cardsSummary) {
        var kpi = {
          userId: 'user123',
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date()
        };
        cardsSummary.forEach(function(card) {
          kpi.monthlySpend += card.currentMonthSpend || 0;
          kpi.totalCreditLimit += card.creditLimit || 0;
          kpi.availableCredit += card.availableCredit || 0;
          kpi.outstandingAmount += card.outstandingBalance || 0;
        });
        return kpi;
      };
    }]);
})();