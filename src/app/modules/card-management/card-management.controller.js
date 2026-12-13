(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$state', '$stateParams', 'CardService', 'TransactionAnalysisService', CardManagementController]);
  function CardManagementController($scope, $state, $stateParams, CardService, TransactionAnalysisService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardAnalysis = null;
    vm.loading = false;
    vm.error = null;
    vm.viewCardDetails = viewCardDetails;
    vm.backToList = backToList;
    activate();
    function activate() {
      if ($stateParams.cardId) {
        loadCardDetails($stateParams.cardId);
      } else {
        loadCards();
      }
    }
    function loadCards() {
      vm.loading = true;
      vm.error = null;
      CardService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
          console.error('Card load error:', error);
        });
    }
    function loadCardDetails(cardId) {
      vm.loading = true;
      vm.error = null;
      CardService.getCardDetails(cardId)
        .then(function(card) {
          vm.selectedCard = card;
          return TransactionAnalysisService.getCardSpend(cardId);
        })
        .then(function(analysis) {
          vm.cardAnalysis = analysis;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details. Please try again.';
          vm.loading = false;
          console.error('Card detail error:', error);
        });
    }
    function viewCardDetails(cardId) {
      $state.go('cardDetail', { cardId: cardId });
    }
    function backToList() {
      $state.go('cardManagement');
    }
  }
})();