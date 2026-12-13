(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('CardComparisonController', ['cardManagementService', '$location', function(cardManagementService, $location) {
      var vm = this;
      vm.comparison = null;
      vm.loading = true;
      vm.error = null;
      var cardIds = $location.search().cards;
      if (!cardIds) {
        vm.error = 'No cards selected for comparison';
        vm.loading = false;
        return;
      }
      var selectedCardIds = cardIds.split(',');
      cardManagementService.compareCards(selectedCardIds).then(function(comparison) {
        vm.comparison = comparison;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load comparison data';
        vm.loading = false;
      });
      vm.getUtilization = function(card) {
        if (!card.creditLimit) return 0;
        return ((card.currentBalance / card.creditLimit) * 100).toFixed(2);
      };
    }]);
})();