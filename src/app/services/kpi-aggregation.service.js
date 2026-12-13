(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', KPIAggregationService);
  KPIAggregationService.$inject = ['CreditCardDataFactory', 'TransactionDataFactory', '$q'];
  function KPIAggregationService(CreditCardDataFactory, TransactionDataFactory, $q) {
    this.getKPIs = getKPIs;
    function getKPIs(userId) {
      return $q.all({
        cards: CreditCardDataFactory.getAllCards(userId),
        transactions: TransactionDataFactory.getMonthlyTransactions(userId, new Date())
      }).then(function(results) {
        var cards = results.cards;
        var transactions = results.transactions;
        var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
        var availableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
        var outstandingAmount = cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
        var monthlySpend = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount
        };
      });
    }
  }
})();