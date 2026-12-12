(function() {
  'use strict';
  angular.module('creditCardApp').service('kpiAggregationService', ['creditCardFactory', 'transactionFactory', '$q', function(creditCardFactory, transactionFactory, $q) {
    const self = this;
    self.aggregateKPIs = function() {
      return $q.all({
        cards: creditCardFactory.fetchAllCards(),
        transactions: transactionFactory.fetchMonthlyTransactions()
      }).then(function(results) {
        const cards = results.cards;
        const transactions = results.transactions;
        const totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
        const availableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
        const outstandingAmount = cards.reduce(function(sum, card) { return sum + card.outstandingBalance; }, 0);
        const monthlySpend = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        return {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date()
        };
      }).catch(function(error) {
        console.error('KPI aggregation failed:', error);
        throw error;
      });
    };
  }]);
})();