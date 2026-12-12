(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['$q', 'CreditCardDataFactory', 'TransactionService', 'KpiModel', function($q, CreditCardDataFactory, TransactionService, KpiModel) {
      this.getKpis = function() {
        return $q.all({
          cards: CreditCardDataFactory.fetchAllCards(),
          monthlySpend: TransactionService.getMonthlySpend()
        }).then(function(results) {
          const cards = results.cards;
          const monthlySpend = results.monthlySpend;
          const totalCreditLimit = cards.reduce((sum, card) => sum + card.creditLimit, 0);
          const outstandingAmount = cards.reduce((sum, card) => sum + card.currentBalance, 0);
          const availableCredit = totalCreditLimit - outstandingAmount;
          return new KpiModel({
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date()
          });
        });
      };
    }]);
})();