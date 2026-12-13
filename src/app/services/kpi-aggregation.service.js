(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      this.getKpiSummary = function() {
        return CreditCardDataFactory.fetchAllCards()
          .then(cards => {
            if (!cards || cards.length === 0) {
              return {
                totalMonthlySpend: 0,
                totalCreditLimit: 0,
                totalAvailableCredit: 0,
                totalOutstanding: 0,
                cardCount: 0,
                lastUpdated: new Date()
              };
            }
            const kpiSummary = {
              totalMonthlySpend: cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0),
              totalCreditLimit: cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0),
              totalAvailableCredit: cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0),
              totalOutstanding: cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0),
              cardCount: cards.length,
              lastUpdated: new Date()
            };
            return kpiSummary;
          })
          .catch(error => {
            console.error('Error aggregating KPIs:', error);
            return $q.reject(error);
          });
      };
    }]);
})();