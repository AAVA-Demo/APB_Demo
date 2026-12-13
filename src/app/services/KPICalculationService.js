(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPICalculationService', ['CreditCardDataService', 'TransactionService', '$q', function(CreditCardDataService, TransactionService, $q) {
      this.calculateKPIs = function(userId) {
        return $q.all({
          cards: CreditCardDataService.getAllCards(userId),
          transactions: TransactionService.getTransactions(userId)
        }).then(function(data) {
          var cards = data.cards;
          var transactions = data.transactions;
          var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
          var totalAvailableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
          var totalOutstanding = cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
          var currentMonth = new Date().getMonth();
          var currentYear = new Date().getFullYear();
          var monthlySpend = transactions
            .filter(function(t) {
              var d = new Date(t.date);
              return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
            })
            .reduce(function(sum, t) { return sum + t.amount; }, 0);
          return [
            { name: 'Monthly Spend', value: monthlySpend, icon: 'glyphicon-credit-card', unit: '$' },
            { name: 'Total Credit Limit', value: totalCreditLimit, icon: 'glyphicon-stats', unit: '$' },
            { name: 'Available Credit', value: totalAvailableCredit, icon: 'glyphicon-ok-circle', unit: '$' },
            { name: 'Outstanding Amount', value: totalOutstanding, icon: 'glyphicon-warning-sign', unit: '$' }
          ];
        });
      };
    }]);
})();