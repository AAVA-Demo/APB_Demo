(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionDataFactory', '$q', function(CreditCardDataFactory, TransactionDataFactory, $q) {
      this.getKpis = function() {
        return $q.all({
          cards: CreditCardDataFactory.getAllCards(),
          transactions: TransactionDataFactory.getMonthlyTransactions()
        }).then(function(results) {
          const cards = results.cards.data;
          const transactions = results.transactions.data;
          const totalCreditLimit = cards.reduce((sum, card) => sum + card.creditLimit, 0);
          const outstandingAmount = cards.reduce((sum, card) => sum + card.outstandingBalance, 0);
          const availableCredit = totalCreditLimit - outstandingAmount;
          const monthlySpend = transactions.reduce((sum, txn) => sum + txn.amount, 0);
          const creditUtilization = totalCreditLimit > 0 ? (outstandingAmount / totalCreditLimit * 100).toFixed(2) : 0;
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            creditUtilization: creditUtilization
          };
        });
      };
    }]);
})();