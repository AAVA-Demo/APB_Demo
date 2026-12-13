(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', 'CardManagementService', 'SpendAnalysisService', function($scope, CardManagementService, SpendAnalysisService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardAnalysis = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(card) {
        vm.cards.forEach(function(c) { c.isActive = false; });
        card.isActive = true;
        vm.selectedCard = card;
        SpendAnalysisService.getCardSpendAnalysis(card.cardId)
          .then(function(analysis) {
            vm.selectedCardAnalysis = analysis;
            vm.selectedCardAnalysis.utilizationRate = ((card.currentBalance / card.creditLimit) * 100).toFixed(2);
          })
          .catch(function(error) {
            vm.error = 'Failed to load spend analysis';
          });
      };
      CardManagementService.loadAllCards()
        .then(function(cards) {
          vm.cards = cards.map(function(card) {
            card.isActive = false;
            card.utilizationRate = ((card.currentBalance / card.creditLimit) * 100).toFixed(2);
            return card;
          });
          vm.loading = false;
          if (vm.cards.length > 0) {
            vm.selectCard(vm.cards[0]);
          }
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
    }]);
})();