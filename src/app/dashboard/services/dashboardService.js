(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('dashboardService', ['creditCardDataFactory', '$q', function(creditCardDataFactory, $q) {
      var self = this;

      self.loadDashboardData = function() {
        return creditCardDataFactory.getCreditCards()
          .then(function(cards) {
            var kpi = self.calculateAggregatedKPIs(cards);
            return {
              kpi: kpi,
              cards: cards
            };
          });
      };

      self.calculateAggregatedKPIs = function(cards) {
        var totalCreditLimit = 0;
        var totalAvailableCredit = 0;
        var totalOutstanding = 0;
        var totalMonthlySpend = 0;

        cards.forEach(function(card) {
          totalCreditLimit += card.creditLimit || 0;
          totalAvailableCredit += card.availableCredit || 0;
          totalOutstanding += card.outstandingBalance || 0;
          totalMonthlySpend += card.currentMonthSpend || 0;
        });

        return {
          monthlySpend: totalMonthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: totalAvailableCredit,
          outstandingAmount: totalOutstanding,
          lastUpdated: new Date()
        };
      };
    }]);
})();