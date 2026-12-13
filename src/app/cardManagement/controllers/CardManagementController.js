(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['$scope', '$routeParams', '$location', 'CardService'];
  function CardManagementController($scope, $routeParams, $location, CardService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    activate();
    function activate() {
      if ($routeParams.cardId) {
        loadCardDetails($routeParams.cardId);
      } else {
        loadAllCards();
      }
    }
    function loadAllCards() {
      vm.loading = true;
      vm.error = null;
      CardService.getAllCards()
        .then(function(response) {
          vm.cards = response.cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
          console.error('Card loading error:', error);
        });
    }
    function loadCardDetails(cardId) {
      vm.loading = true;
      vm.error = null;
      CardService.getCardDetails(cardId)
        .then(function(response) {
          vm.selectedCard = response.card;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details. Please try again.';
          vm.loading = false;
          console.error('Card detail error:', error);
        });
    }
    function selectCard(cardId) {
      $location.path('/cards/' + cardId);
    }
  }
})();