(function() {
  'use strict';
  angular.module('multiCard.module')
    .controller('CardComparisonController', ['$scope', 'cardDataService', 'transactionService', CardComparisonController]);
  function CardComparisonController($scope, cardDataService, transactionService) {
    const vm = this;
    vm.comparisonData = [];
    vm.loading = true;
    vm.error = null;
    const init = () => {
      const selectedCardIds = ['card1', 'card2'];
      cardDataService.getCardDetails(selectedCardIds).then(cards => {
        const promises = cards.map(card => {
          return transactionService.getCardSpending(card.cardId).then(spending => {
            return {
              card: card,
              spending: spending
            };
          });
        });
        return Promise.all(promises);
      }).then(data => {
        vm.comparisonData = data;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load comparison data.';
        vm.loading = false;
        console.error('Comparison error:', err);
      });
    };
    init();
  }
})();