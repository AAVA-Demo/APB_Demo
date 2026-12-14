(function() {
  'use strict';
  angular.module('creditDashboardModule')
    .service('KpiService', [function() {
      this.computePortfolioKpis = function(cards, transactions) {
        var kpiSummary = {
          totalLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0,
          monthlySpendByCard: {},
          monthlySpendTotal: 0
        };
        if (!cards || cards.length === 0) {
          return kpiSummary;
        }
        cards.forEach(function(card) {
          kpiSummary.totalLimit += card.limit || 0;
          kpiSummary.totalAvailableCredit += card.availableCredit || 0;
          var outstanding = (card.limit || 0) - (card.availableCredit || 0);
          kpiSummary.totalOutstandingAmount += outstanding;
        });
        if (transactions && transactions.length > 0) {
          transactions.forEach(function(txn) {
            if (txn.txnType === 'debit' || txn.txnType === 'purchase') {
              var cardId = txn.cardId;
              if (!kpiSummary.monthlySpendByCard[cardId]) {
                kpiSummary.monthlySpendByCard[cardId] = 0;
              }
              kpiSummary.monthlySpendByCard[cardId] += txn.amount || 0;
              kpiSummary.monthlySpendTotal += txn.amount || 0;
            }
          });
        }
        return kpiSummary;
      };
    }]);
})();