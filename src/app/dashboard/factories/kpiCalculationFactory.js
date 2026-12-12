(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('kpiCalculationFactory', [function() {
      return {
        calculateKPIs: function(cards, transactions) {
          const kpis = {
            monthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0
          };
          
          cards.forEach(function(card) {
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.totalAvailableCredit += card.availableCredit || 0;
            kpis.totalOutstanding += card.outstandingAmount || 0;
          });
          
          transactions.forEach(function(txn) {
            if (txn.transactionType === 'debit') {
              kpis.monthlySpend += txn.amount || 0;
            }
          });
          
          return kpis;
        }
      };
    }]);
})();