(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('KPIAggregationService', ['CreditCardDataFactory', 'TransactionDataFactory', '$q', function(CreditCardDataFactory, TransactionDataFactory, $q) {
      this.loadDashboardData = function() {
        return $q.all({
          cards: CreditCardDataFactory.fetchAllCards(),
          transactions: TransactionDataFactory.fetchMonthlyTransactions()
        }).then(function(results) {
          var cards = results.cards;
          var transactions = results.transactions;
          var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
          var totalAvailableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
          var totalOutstanding = cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
          var monthlySpend = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstanding: totalOutstanding,
            cardCount: cards.length,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();