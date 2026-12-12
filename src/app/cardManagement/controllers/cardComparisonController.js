(function() {
  'use strict';
  angular.module('cardManagementModule').controller('CardComparisonController', ['$scope', 'CreditCardService', 'UserProfileService', function($scope, CreditCardService, UserProfileService) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCards = [];
    vm.comparisonData = [];
    vm.toggleCardSelection = toggleCardSelection;
    vm.isCardSelected = isCardSelected;
    function init() {
      UserProfileService.getUserCards().then(userProfile => {
        return CreditCardService.getCardDetails(userProfile.cards);
      }).then(cards => {
        vm.cards = cards;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    }
    function toggleCardSelection(card) {
      const idx = vm.selectedCards.findIndex(c => c.cardId === card.cardId);
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        if (vm.selectedCards.length < 4) {
          vm.selectedCards.push(card);
        }
      }
      updateComparison();
    }
    function isCardSelected(card) {
      return vm.selectedCards.some(c => c.cardId === card.cardId);
    }
    function updateComparison() {
      vm.comparisonData = vm.selectedCards.map(card => ({
        cardName: card.cardName,
        creditLimit: card.creditLimit,
        availableCredit: card.availableCredit,
        currentMonthSpend: card.currentMonthSpend,
        utilization: ((card.outstandingBalance / card.creditLimit) * 100).toFixed(1)
      }));
    }
    init();
  }]);
})();