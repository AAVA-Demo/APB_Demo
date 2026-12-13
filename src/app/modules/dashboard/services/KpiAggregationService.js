(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('KpiAggregationService', ['$q', 'CreditCardDataFactory', 'TransactionProcessingService', function($q, CreditCardDataFactory, TransactionProcessingService) {
      const self = this;
      self.getKpis = function() {
        const promises = {
          cards: CreditCardDataFactory.fetchAllCards(),
          transactions: TransactionProcessingService.getMonthlySpend()
        };
        return $q.all(promises)
          .then(function(results) {
            const cards = results.cards;
            const transactions = results.transactions;
            let totalCreditLimit = 0;
            let availableCredit = 0;
            let outstandingAmount = 0;
            cards.forEach(function(card) {
              totalCreditLimit += card.creditLimit || 0;
              availableCredit += card.availableCredit || 0;
              outstandingAmount += card.currentBalance || 0;
            });
            return {
              monthlySpend: transactions.currentMonthSpend || 0,
              totalCreditLimit: totalCreditLimit,
              availableCredit: availableCredit,
              outstandingAmount: outstandingAmount,
              lastUpdated: new Date()
            };
          });
      };
    }]);
})();