(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', ['cardManagementService', '$scope', '$routeParams', '$location', function(cardManagementService, $scope, $routeParams, $location) {
      const vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.filterCriteria = {
        status: '',
        cardType: ''
      };
      const userId = 'user123';
      function loadCards() {
        vm.loading = true;
        cardManagementService.getUserCards(userId)
          .then(cards => {
            vm.cards = cards;
            vm.filteredCards = cards;
            vm.loading = false;
            if ($routeParams.cardId) {
              vm.selectedCard = cardManagementService.getCardById($routeParams.cardId);
            }
          })
          .catch(error => {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }
      vm.selectCard = function(cardId) {
        $location.path(`/cards/${cardId}`);
      };
      vm.applyFilter = function() {
        vm.filteredCards = vm.cards.filter(card => {
          let match = true;
          if (vm.filterCriteria.status && card.status !== vm.filterCriteria.status) {
            match = false;
          }
          if (vm.filterCriteria.cardType && card.cardType !== vm.filterCriteria.cardType) {
            match = false;
          }
          return match;
        });
      };
      vm.clearFilter = function() {
        vm.filterCriteria = { status: '', cardType: '' };
        vm.filteredCards = vm.cards;
      };
      loadCards();
    }]);
})();