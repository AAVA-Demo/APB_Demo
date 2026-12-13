(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardListController', ['$scope', '$routeParams', '$location', '$filter', 'CardManagementService', function($scope, $routeParams, $location, $filter, CardManagementService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.filterType = '';
      vm.selectCard = selectCard;
      vm.getFilteredCards = getFilteredCards;

      activate();

      function activate() {
        loadCards();
        if ($routeParams.cardId) {
          loadCardDetail($routeParams.cardId);
        }
      }

      function loadCards() {
        vm.loading = true;
        vm.error = null;
        CardManagementService.getAllCardsWithSpending()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }

      function loadCardDetail(cardId) {
        CardManagementService.getAllCardsWithSpending()
          .then(function(cards) {
            vm.selectedCard = cards.find(function(card) {
              return card.cardId === cardId;
            });
            if (!vm.selectedCard) {
              vm.error = 'Card not found';
            }
          });
      }

      function selectCard(cardId) {
        $location.path('/cards/' + cardId);
      }

      function getFilteredCards() {
        if (!vm.filterType) {
          return vm.cards;
        }
        return $filter('filter')(vm.cards, {cardType: vm.filterType});
      }
    }]);
})();