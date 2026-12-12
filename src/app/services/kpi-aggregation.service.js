(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionProcessingService', '$q', function(CreditCardDataFactory, TransactionProcessingService, $q) {
      var self = this;
      self.getKpiData = function() {
        return $q.all({
          cards: CreditCardDataFactory.getAllCards(),
          transactions: TransactionProcessingService.getMonthlyTransactions()
        }).then(function(results) {
          var cards = results.cards;
          var transactions = results.transactions;
          var totalCreditLimit = 0;
          var availableCredit = 0;
          var outstandingAmount = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit || 0;
            availableCredit += card.availableCredit || 0;
            outstandingAmount += card.outstandingBalance || 0;
          });
          var monthlySpend = transactions.reduce(function(sum, t) { return sum + (t.amount || 0); }, 0);
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();