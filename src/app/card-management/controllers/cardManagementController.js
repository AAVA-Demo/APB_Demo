(function() {
  'use strict';
  angular.module('creditCard.management').controller('CardManagementController', ['$scope', 'CardDataService', 'KPIService', function($scope, CardDataService, KPIService) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardKPIs = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      KPIService.getMockCardKPIs(card.cardId).then(function(kpis) {
        vm.cardKPIs = kpis;
      }).catch(function(error) {
        vm.error = 'Failed to load card KPIs';
      });
    };
    CardDataService.getMockCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
      if (cards.length > 0) {
        vm.selectCard(cards[0]);
      }
    }).catch(function(error) {
      vm.error = 'Failed to load cards';
      vm.loading = false;
    });
  }]);
})();