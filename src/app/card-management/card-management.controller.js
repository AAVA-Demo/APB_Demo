(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardManagementController', ['$scope', 'CreditCardDataFactory', 'CardAnalyticsService', function($scope, CreditCardDataFactory, CardAnalyticsService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.trendData = null;
    vm.loading = true;

    CreditCardDataFactory.getCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    }).catch(function(error) {
      vm.loading = false;
    });

    vm.selectCard = function(card) {
      vm.selectedCard = card;
      CardAnalyticsService.getCardSpendTrend(card.cardId).then(function(trend) {
        vm.trendData = trend;
      });
    };
  }]);
})();