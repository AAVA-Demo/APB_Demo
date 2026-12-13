(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIService', ['$q', 'CreditCardService', 'TransactionService', function($q, CreditCardService, TransactionService) {
      this.getKPIs = function() {
        return $q.all({
          cards: CreditCardService.getAllCards(),
          transactions: TransactionService.getMonthlyTransactions()
        }).then(function(results) {
          const cards = results.cards || [];
          const transactions = results.transactions || [];
          const monthlySpend = transactions.reduce(function(sum, t) { return sum + (t.amount || 0); }, 0);
          const totalCreditLimit = cards.reduce(function(sum, c) { return sum + (c.creditLimit || 0); }, 0);
          const availableCredit = cards.reduce(function(sum, c) { return sum + (c.availableCredit || 0); }, 0);
          const outstandingAmount = cards.reduce(function(sum, c) { return sum + (c.outstandingBalance || 0); }, 0);
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            cards: cards
          };
        }).catch(function(error) {
          console.error('Error aggregating KPIs:', error);
          return $q.reject(error);
        });
      };
    }]);
})();