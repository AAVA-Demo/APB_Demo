(function() {
  'use strict';
  angular.module('dashboardKpiModule')
    .factory('KpiCalculatorFactory', [function() {
      return {
        calculateKpis: function(cards, transactions) {
          try {
            var totalCreditLimit = 0;
            var totalAvailableCredit = 0;
            var totalOutstanding = 0;
            var monthlySpend = 0;
            cards.forEach(function(card) {
              totalCreditLimit += card.creditLimit || 0;
              totalAvailableCredit += card.availableCredit || 0;
              totalOutstanding += card.outstandingAmount || 0;
            });
            transactions.forEach(function(txn) {
              monthlySpend += txn.amount || 0;
            });
            return {
              monthlySpend: monthlySpend,
              totalCreditLimit: totalCreditLimit,
              totalAvailableCredit: totalAvailableCredit,
              totalOutstanding: totalOutstanding,
              cardCount: cards.length,
              lastRefreshed: new Date()
            };
          } catch (e) {
            return {
              monthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0,
              cardCount: 0,
              lastRefreshed: new Date()
            };
          }
        }
      };
    }]);
})();