(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardListController', ['CardService', '$scope', '$location', function(CardService, $scope, $location) {
      const vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.loading = true;
      vm.filterText = '';
      vm.selectCard = selectCard;
      vm.applyFilter = applyFilter;
      init();
      function init() {
        loadCards();
      }
      function loadCards() {
        vm.loading = true;
        CardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.filteredCards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.loading = false;
          });
      }
      function selectCard(cardId) {
        $location.path('/cards/' + cardId);
      }
      function applyFilter() {
        if (!vm.filterText) {
          vm.filteredCards = vm.cards;
        } else {
          vm.filteredCards = vm.cards.filter(function(card) {
            return card.cardType.toLowerCase().includes(vm.filterText.toLowerCase()) ||
                   card.bankName.toLowerCase().includes(vm.filterText.toLowerCase());
          });
        }
      }
    }]);
})();