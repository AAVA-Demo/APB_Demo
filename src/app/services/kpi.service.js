(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIService', ['CreditCardDataFactory', 'TransactionService', '$q', function(CreditCardDataFactory, TransactionService, $q) {
    this.getKPIs = function() {
      const cardsPromise = CreditCardDataFactory.query().$promise.catch(function() {
        return [{cardId: 'c1', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000},
                {cardId: 'c2', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000}];
      });
      const transactionsPromise = TransactionService.getMonthlyTransactions();
      return $q.all([cardsPromise, transactionsPromise]).then(function(results) {
        const cards = results[0];
        const transactions = results[1];
        const totalCreditLimit = cards.reduce((sum, c) => sum + c.creditLimit, 0);
        const totalAvailableCredit = cards.reduce((sum, c) => sum + c.availableCredit, 0);
        const totalOutstanding = cards.reduce((sum, c) => sum + c.outstandingAmount, 0);
        const monthlySpend = transactions.reduce((sum, t) => sum + t.amount, 0);
        return {monthlySpend, totalCreditLimit, totalAvailableCredit, totalOutstanding};
      });
    };
  }]);
})();