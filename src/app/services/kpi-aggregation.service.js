(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['CreditCardApiFactory', 'TransactionApiFactory', '$q', function(CreditCardApiFactory, TransactionApiFactory, $q) {
      this.getKpiData = function() {
        return $q.all({
          cards: CreditCardApiFactory.fetchAllCards(),
          transactions: TransactionApiFactory.fetchTransactions()
        }).then(function(result) {
          const cards = result.cards;
          const transactions = result.transactions;
          const currentMonth = new Date().getMonth();
          const currentYear = new Date().getFullYear();
          const monthlyTransactions = transactions.filter(function(t) {
            const tDate = new Date(t.transactionDate);
            return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
          });
          const monthlySpend = monthlyTransactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          const totalCreditLimit = cards.reduce(function(sum, c) { return sum + c.creditLimit; }, 0);
          const availableCredit = cards.reduce(function(sum, c) { return sum + c.availableCredit; }, 0);
          const outstandingAmount = cards.reduce(function(sum, c) { return sum + c.balance; }, 0);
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