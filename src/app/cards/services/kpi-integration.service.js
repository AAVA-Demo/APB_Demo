(function() {
  'use strict';
  angular.module('creditCardApp.cards').service('KpiIntegrationService', [function() {
    this.calculateAggregatedKpis = (cards) => {
      return {
        totalCards: cards.length,
        totalCreditLimit: cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0),
        totalAvailableCredit: cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0),
        totalOutstanding: cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0),
        totalMonthlySpend: cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0)
      };
    };
  }]);
})();