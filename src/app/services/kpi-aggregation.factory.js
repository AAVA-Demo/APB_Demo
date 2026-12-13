(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPIAggregationFactory', ['$q', 'CreditCardService', 'TransactionService', function($q, CreditCardService, TransactionService) {
      return {
        aggregateKPIs: function(userId) {
          return $q.all({
            cards: CreditCardService.getCardSummaries(userId),
            transactions: TransactionService.getTransactionSummary(userId)
          }).then(results => {
            const cards = results.cards;
            const transactions = results.transactions;
            const totalCreditLimit = cards.reduce((sum, c) => sum + c.creditLimit, 0);
            const availableCredit = cards.reduce((sum, c) => sum + c.availableCredit, 0);
            const outstandingAmount = cards.reduce((sum, c) => sum + c.outstandingAmount, 0);
            const utilizationPercentage = totalCreditLimit > 0 ? ((totalCreditLimit - availableCredit) / totalCreditLimit * 100).toFixed(1) : 0;
            return {
              monthlySpend: transactions.currentMonthSpend,
              totalCreditLimit: totalCreditLimit,
              availableCredit: availableCredit,
              outstandingAmount: outstandingAmount,
              utilizationPercentage: parseFloat(utilizationPercentage),
              cardCount: cards.length,
              lastUpdated: new Date()
            };
          });
        }
      };
    }]);
})();