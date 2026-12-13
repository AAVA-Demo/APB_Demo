(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardComparisonController', ['$location', '$q', 'CreditCardService', 'TransactionService', function($location, $q, CreditCardService, TransactionService) {
      const vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      const cardIds = ($location.search().cardIds || '').split(',').filter(id => id);
      if (cardIds.length < 2) {
        vm.error = 'Please select at least 2 cards to compare';
        vm.loading = false;
        return;
      }
      CreditCardService.getCardDetails(cardIds)
        .then(cards => {
          const spendPromises = cards.map(card => 
            TransactionService.getCardSpendSummary(card.cardId)
              .then(spend => {
                card.spendSummary = spend;
                return card;
              })
          );
          return $q.all(spendPromises);
        })
        .then(cardsWithSpend => {
          vm.cards = cardsWithSpend;
          vm.loading = false;
        })
        .catch(err => {
          vm.error = 'Failed to load card comparison data';
          vm.loading = false;
          console.error(err);
        });
      vm.formatCurrency = (amount) => {
        return '₹' + (amount || 0).toLocaleString('en-IN');
      };
    }]);
})();