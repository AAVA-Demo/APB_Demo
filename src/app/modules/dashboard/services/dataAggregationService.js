(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('dataAggregationService', ['creditCardDataFactory', 'kpiCalculationService', '$q', function(creditCardDataFactory, kpiCalculationService, $q) {
      var self = this;
      self.getConsolidatedData = function(userId) {
        return creditCardDataFactory.fetchCards(userId)
          .then(function(cards) {
            var summary = {
              userId: userId,
              cards: cards,
              totalCreditLimit: 0,
              totalOutstanding: 0,
              availableCredit: 0,
              monthlySpend: 0,
              lastUpdated: new Date()
            };
            cards.forEach(function(card) {
              summary.totalCreditLimit += card.creditLimit;
              summary.totalOutstanding += card.outstanding;
              summary.monthlySpend += card.currentMonthSpend;
            });
            summary.availableCredit = summary.totalCreditLimit - summary.totalOutstanding;
            return summary;
          });
      };
    }]);
})();