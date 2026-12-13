(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$filter', 'CardManagementService', function($scope, $filter, CardManagementService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.cardSpendSummary = null;
      vm.loading = true;
      vm.error = null;
      vm.searchTerm = '';
      vm.selectCard = selectCard;
      vm.clearSelection = clearSelection;
      init();
      function init() {
        loadCards();
      }
      function loadCards() {
        vm.loading = true;
        vm.error = null;
        CardManagementService.getAllCards()
          .then(function(data) {
            vm.cards = data;
            $scope.cards = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }
      function selectCard(cardId) {
        const card = vm.cards.find(c => c.cardId === cardId);
        if (!card) return;
        vm.selectedCard = card;
        $scope.selectedCard = card;
        CardManagementService.getCardSpend(cardId)
          .then(function(data) {
            vm.cardSpendSummary = data;
            $scope.cardSpendSummary = data;
          })
          .catch(function(error) {
            vm.cardSpendSummary = null;
          });
      }
      function clearSelection() {
        vm.selectedCard = null;
        vm.cardSpendSummary = null;
        $scope.selectedCard = null;
        $scope.cardSpendSummary = null;
      }
    }]);
})();