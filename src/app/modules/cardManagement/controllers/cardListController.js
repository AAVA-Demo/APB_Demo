(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['cardManagementService', '$scope', '$location', function(cardManagementService, $scope, $location) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.selectedCards = [];

      vm.viewCardDetail = viewCardDetail;
      vm.toggleCardSelection = toggleCardSelection;
      vm.isCardSelected = isCardSelected;

      activate();

      function activate() {
        cardManagementService.getUserCards()
          .then(function(cards) {
            vm.cards = cards;
            $scope.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Error loading cards:', error);
            vm.loading = false;
          });
      }

      function viewCardDetail(cardId) {
        $location.path('/cards/' + cardId);
      }

      function toggleCardSelection(card) {
        var index = vm.selectedCards.findIndex(function(c) { return c.cardId === card.cardId; });
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          if (vm.selectedCards.length < 3) {
            vm.selectedCards.push(card);
          }
        }
      }

      function isCardSelected(card) {
        return vm.selectedCards.some(function(c) { return c.cardId === card.cardId; });
      }
    }]);
})();