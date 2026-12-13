(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardManagementController', ['$scope', '$stateParams', 'CardManagementService', 'CardSpendAnalysisService', function($scope, $stateParams, CardManagementService, CardSpendAnalysisService) {
      var vm = this;
      vm.cards = [];
      vm.portfolio = {};
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.filterType = '';
      vm.filterIssuer = '';
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        loadCardSpendAnalysis(card.cardId);
      };
      vm.applyFilter = function() {
        vm.cards = CardManagementService.filterCards(vm.filterType, vm.filterIssuer);
      };
      function loadCardSpendAnalysis(cardId) {
        CardSpendAnalysisService.getCardSpendSummary(cardId)
          .then(function(summary) {
            vm.selectedCard.spendSummary = summary;
          })
          .catch(function() {
            vm.selectedCard.spendSummary = null;
          });
      }
      function init() {
        vm.loading = true;
        CardManagementService.getUserCards()
          .then(function(data) {
            vm.portfolio = data.portfolio;
            vm.cards = data.cards;
            vm.loading = false;
            if ($stateParams.cardId) {
              var card = vm.cards.find(function(c) { return c.cardId === $stateParams.cardId; });
              if (card) {
                vm.selectCard(card);
              }
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      }
      init();
    }]);
})();