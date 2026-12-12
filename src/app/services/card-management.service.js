(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['CreditCardDataFactory', 'TransactionFactory', '$q', function(CreditCardDataFactory, TransactionFactory, $q) {
    this.getAllCards = function() {
      return $q.all([
        CreditCardDataFactory.fetchCards(),
        TransactionFactory.fetchSpending()
      ]).then(results => {
        const cards = results[0];
        const spending = results[1];
        const spendingMap = {};
        spending.forEach(s => {
          spendingMap[s.cardId] = s.monthlySpend;
        });
        cards.forEach(card => {
          if (spendingMap[card.cardId]) {
            card.monthlySpend = spendingMap[card.cardId];
          }
        });
        return cards;
      });
    };
  }]);
})();