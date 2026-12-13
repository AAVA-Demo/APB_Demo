(function() {
  'use strict';
  angular.module('cardManagementModule').service('CardManagementService', ['CreditCardFactory', 'TransactionService', 'AuthService', '$q', function(CreditCardFactory, TransactionService, AuthService, $q) {
    this.getAllCards = () => {
      return AuthService.validateSession().then(() => {
        const userId = 'user123';
        return CreditCardFactory.fetchCards(userId).then(cards => {
          const spendPromises = cards.map(card => 
            TransactionService.getCardSpendSummary(card.cardId)
              .then(summary => Object.assign({}, card, { spendSummary: summary }))
              .catch(() => Object.assign({}, card, { spendSummary: null }))
          );
          return $q.all(spendPromises);
        });
      });
    };
  }]);
})();