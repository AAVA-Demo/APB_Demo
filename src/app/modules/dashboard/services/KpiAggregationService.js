(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('KpiAggregationService', ['CreditCardService', 'TransactionService', '$q', KpiAggregationService]);
  function KpiAggregationService(CreditCardService, TransactionService, $q) {
    var service = this;
    service.getKpiData = function() {
      return $q.all({
        cards: CreditCardService.getAllCards(),
        transactions: TransactionService.getCurrentMonthTransactions()
      }).then(function(results) {
        var cards = results.cards || [];
        var transactions = results.transactions || [];
        var totalCreditLimit = 0;
        var totalAvailableCredit = 0;
        var totalOutstanding = 0;
        cards.forEach(function(card) {
          totalCreditLimit += card.creditLimit || 0;
          totalAvailableCredit += card.availableCredit || 0;
          totalOutstanding += card.outstandingAmount || 0;
        });
        var monthlySpend = 0;
        transactions.forEach(function(txn) {
          monthlySpend += txn.amount || 0;
        });
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          totalAvailableCredit: totalAvailableCredit,
          totalOutstanding: totalOutstanding
        };
      });
    };
  }
})();