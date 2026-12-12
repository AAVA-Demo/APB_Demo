(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('AggregationService', ['CardDataService', '$q', function(CardDataService, $q) {
      const self = this;
      self.getDashboardData = function() {
        return CardDataService.getAllCards()
          .then(function(cards) {
            const kpis = aggregateKPIs(cards);
            return {
              kpis: kpis,
              cards: cards,
              lastUpdated: new Date()
            };
          });
      };
      function aggregateKPIs(cards) {
        return cards.reduce(function(acc, card) {
          acc.monthlySpend += card.currentMonthSpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.availableCredit += card.availableCredit || 0;
          acc.outstandingAmount += card.outstandingBalance || 0;
          return acc;
        }, {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        });
      }
    }]);
})();