(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('cardListController', ['$scope', 'cardService', 'spendAnalysisService', function($scope, cardService, spendAnalysisService) {
      const vm = this;
      vm.cards = [];
      vm.spendAnalysis = {};
      vm.loading = true;
      vm.error = null;
      vm.filterText = '';
      vm.filteredCards = [];
      function loadCards() {
        cardService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.filteredCards = cards;
          const cardIds = cards.map(function(card) { return card.cardId; });
          return spendAnalysisService.getCardWiseSpend(cardIds);
        }).then(function(spendData) {
          spendData.forEach(function(spend) {
            vm.spendAnalysis[spend.cardId] = spend;
          });
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      }
      vm.filterCards = function() {
        const filter = vm.filterText.toLowerCase();
        vm.filteredCards = vm.cards.filter(function(card) {
          return card.cardHolderName.toLowerCase().includes(filter) ||
                 card.bankName.toLowerCase().includes(filter) ||
                 card.cardType.toLowerCase().includes(filter);
        });
      };
      vm.getUtilization = function(card) {
        if (!card.creditLimit || card.creditLimit === 0) return 0;
        return ((card.creditLimit - card.availableCredit) / card.creditLimit * 100).toFixed(2);
      };
      loadCards();
    }]);
})();