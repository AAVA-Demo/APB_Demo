(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPICalculationService', ['$q', function($q) {
      const self = this;
      
      self.calculateKPIs = function(cards) {
        if (!cards || cards.length === 0) {
          return $q.resolve({
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cardCount: 0
          });
        }
        
        const kpis = cards.reduce(function(acc, card) {
          acc.totalMonthlySpend += card.monthlySpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.totalAvailableCredit += card.availableCredit || 0;
          acc.totalOutstanding += card.outstandingAmount || 0;
          return acc;
        }, {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          cardCount: cards.length
        });
        
        return $q.resolve(kpis);
      };
      
      self.calculateAvailableCredit = function(creditLimit, outstandingAmount) {
        return Math.max(0, creditLimit - outstandingAmount);
      };
    }]);
})();