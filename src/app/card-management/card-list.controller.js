(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardListController', CardListController);
  CardListController.$inject = ['$scope', '$location', 'CardDataFactory', 'CardSelectionService'];
  function CardListController($scope, $location, CardDataFactory, CardSelectionService) {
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
      CardDataFactory.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
    }
    function selectCard(cardId) {
      CardSelectionService.selectCard(cardId);
      $location.path('/cards/' + cardId);
    }
  }
})();