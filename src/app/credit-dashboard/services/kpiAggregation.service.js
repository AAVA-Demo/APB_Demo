(function() {
  'use strict';
  angular.module('creditDashboard')
    .service('KpiAggregationService', [function() {
      var service = this;
      service.computeKpi = function(cards, transactions) {
        var kpiSummary = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          lastUpdatedAt: new Date()
        };
        if (!cards || cards.length === 0) {
          return kpiSummary;
        }
        cards.forEach(function(card) {
          kpiSummary.totalCreditLimit += card.creditLimit || 0;
          kpiSummary.totalAvailableCredit += card.availableCredit || 0;
          kpiSummary.totalOutstanding += card.currentOutstanding || 0;
        });
        if (transactions && transactions.length > 0) {
          var now = new Date();
          var currentMonth = now.getMonth();
          var currentYear = now.getFullYear();
          transactions.forEach(function(txn) {
            var txnDate = new Date(txn.transactionDate);
            if (txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear) {
              kpiSummary.monthlySpend += txn.amount || 0;
            }
          });
        }
        return kpiSummary;
      };
    }]);
})();