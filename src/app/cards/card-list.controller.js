(function() {
  'use strict';
  angular.module('app.cards').controller('CardListController', CardListController);
  CardListController.$inject = ['CardDataFactory', '$state', '$scope'];
  function CardListController(CardDataFactory, $state, $scope) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    activate();
    function activate() {
      loadCards();
    }
    function loadCards() {
      vm.loading = true;
      vm.error = null;
      CardDataFactory.fetchAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
      });
    }
    function selectCard(cardId) {
      $state.go('cardDetails', { cardId: cardId });
    }
  }
})();