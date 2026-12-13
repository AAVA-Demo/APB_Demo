(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['CardRepositoryFactory', 'CardSelectionService', '$scope', '$location', CardListController]);
  function CardListController(CardRepositoryFactory, CardSelectionService, $scope, $location) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      CardSelectionService.selectCard(card);
      $location.path('/cards/' + card.cardId);
    };
    function loadCards() {
      vm.loading = true;
      CardRepositoryFactory.fetchAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
      });
    }
    loadCards();
  }
})();