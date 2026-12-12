(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['CardManagementService', '$scope', '$location', function(CardManagementService, $scope, $location) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.selectedCardId = null;
      vm.loadCards = function() {
        vm.loading = true;
        CardManagementService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.loading = false;
          console.error('Failed to load cards', error);
        });
      };
      vm.selectCard = function(cardId) {
        vm.selectedCardId = cardId;
        CardManagementService.setSelectedCard(cardId);
        $location.path('/cards/' + cardId);
      };
      vm.loadCards();
    }]);
})();