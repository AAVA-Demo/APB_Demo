(function() {
  'use strict';
  angular.module('multiCard.module')
    .controller('CardManagementController', ['$scope', '$location', 'authService', 'cardDataService', CardManagementController]);
  function CardManagementController($scope, $location, authService, cardDataService) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCards = [];
    vm.selectCard = (card) => {
      const idx = vm.selectedCards.findIndex(c => c.cardId === card.cardId);
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        vm.selectedCards.push(card);
      }
    };
    vm.isSelected = (card) => {
      return vm.selectedCards.some(c => c.cardId === card.cardId);
    };
    vm.compareCards = () => {
      if (vm.selectedCards.length >= 2) {
        $location.path('/multi-card/comparison');
      }
    };
    const init = () => {
      if (!authService.validateSession()) {
        vm.error = 'Session expired. Please log in again.';
        vm.loading = false;
        return;
      }
      cardDataService.getAllCards('user123').then(cards => {
        vm.cards = cards.map(card => {
          card.utilizationPercentage = card.creditLimit > 0 ? (card.outstandingBalance / card.creditLimit) * 100 : 0;
          return card;
        });
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
        console.error('Card load error:', err);
      });
    };
    init();
  }
})();