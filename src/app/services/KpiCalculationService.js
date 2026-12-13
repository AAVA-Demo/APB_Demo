(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiCalculationService', [function() {
      this.calculateKPIs = function(cards, transactions) {
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          cardCount: cards.length
        };
        cards.forEach(function(card) {
          kpis.totalCreditLimit += card.creditLimit;
          kpis.totalAvailableCredit += card.availableCredit;
          kpis.totalOutstanding += card.outstandingAmount;
        });
        var currentMonth = new Date().getMonth();
        transactions.forEach(function(txn) {
          if (new Date(txn.date).getMonth() === currentMonth) {
            kpis.monthlySpend += txn.amount;
          }
        });
        return kpis;
      };
    }]);
})();