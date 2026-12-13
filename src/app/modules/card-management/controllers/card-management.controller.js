(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', ['$scope', '$location', 'CardDetailsService', 'SpendAnalysisService', function($scope, $location, CardDetailsService, SpendAnalysisService) {
      const vm = this;
      vm.cards = [];
      vm.cardSpendSummaries = {};
      vm.isLoading = true;
      vm.loadCards = function() {
        vm.isLoading = true;
        CardDetailsService.getAllCards().then(function(cards) {
          vm.cards = cards;
          const promises = cards.map(function(card) {
            return SpendAnalysisService.getCardSpending(card.cardId).then(function(summary) {
              vm.cardSpendSummaries[card.cardId] = summary;
            });
          });
          return Promise.all(promises);
        }).then(function() {
          vm.isLoading = false;
        }, function(error) {
          console.error('Error loading cards:', error);
          vm.isLoading = false;
        });
      };
      vm.selectCard = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.loadCards();
    }]);
})();