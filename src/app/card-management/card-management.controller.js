(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['CardDataService', 'CardSelectionService', '$scope', function(CardDataService, CardSelectionService, $scope) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        CardDataService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
            $scope.$apply();
          });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        CardSelectionService.selectCard(card.cardId);
      };
      vm.isSelected = function(card) {
        return vm.selectedCard && vm.selectedCard.cardId === card.cardId;
      };
      vm.formatCurrency = function(value) {
        return '$' + (value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
      vm.init();
    }]);
})();