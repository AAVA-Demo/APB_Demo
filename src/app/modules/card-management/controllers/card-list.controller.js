(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardService', function($scope, $location, CardService) {
      const vm = this;
      vm.cards = [];
      vm.isLoading = true;
      vm.error = null;
      vm.selectedCardId = null;
      
      vm.init = function() {
        vm.loadCards();
      };
      
      vm.loadCards = function() {
        vm.isLoading = true;
        vm.error = null;
        CardService.getUserCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.isLoading = false;
          });
      };
      
      vm.selectCard = function(cardId) {
        vm.selectedCardId = cardId;
        CardService.setSelectedCard(cardId);
        $location.path('/cards/' + cardId);
      };
      
      vm.getUtilizationPercentage = function(card) {
        if (!card.creditLimit) return 0;
        return ((card.outstandingAmount / card.creditLimit) * 100).toFixed(1);
      };
      
      vm.getUtilizationClass = function(percentage) {
        if (percentage < 30) return 'success';
        if (percentage < 70) return 'warning';
        return 'danger';
      };
      
      vm.init();
    }]);
})();