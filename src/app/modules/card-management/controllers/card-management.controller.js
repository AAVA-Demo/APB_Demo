(function() {
  'use strict';
  angular.module('creditCard.cardManagement').controller('CardManagementController', ['CardManagementService', function(CardManagementService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.spendSummary = null;
    vm.loading = true;
    vm.searchText = '';
    vm.init = function() {
      vm.loading = true;
      CardManagementService.loadAllCards('USER001')
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.loading = false;
        });
    };
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      CardManagementService.getCardSpendAnalysis(card.cardId)
        .then(function(summary) {
          vm.spendSummary = summary;
        });
    };
    vm.isSelected = function(card) {
      return vm.selectedCard && vm.selectedCard.cardId === card.cardId;
    };
    vm.init();
  }]);
})();