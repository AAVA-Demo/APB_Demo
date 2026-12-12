(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['$scope', 'CardDataService', 'CardSpendAnalysisService', 'AuthService'];
  function CardManagementController($scope, CardDataService, CardSpendAnalysisService, AuthService) {
    var vm = this;
    vm.cardPortfolio = { cards: [], selectedCardId: null, totalCards: 0 };
    vm.selectedCardAnalysis = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    activate();
    function activate() {
      AuthService.validateUser()
        .then(function() {
          return CardDataService.getUserCards();
        })
        .then(function(cards) {
          vm.cardPortfolio.cards = cards;
          vm.cardPortfolio.totalCards = cards.length;
          vm.loading = false;
          if (cards.length > 0) {
            selectCard(cards[0].cardId);
          }
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
    }
    function selectCard(cardId) {
      vm.cardPortfolio.selectedCardId = cardId;
      CardSpendAnalysisService.getCardAnalysis(cardId)
        .then(function(analysis) {
          vm.selectedCardAnalysis = analysis;
        })
        .catch(function() {
          vm.selectedCardAnalysis = null;
        });
    }
  }
})();