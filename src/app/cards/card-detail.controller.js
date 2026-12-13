(function() {
  'use strict';
  angular.module('cardManagementModule').controller('CardDetailController', ['CardService', 'MetricsCalculatorService', '$routeParams', '$scope', function(CardService, MetricsCalculatorService, $routeParams, $scope) {
    var vm = this;
    vm.card = null;
    vm.spending = null;
    vm.loading = true;
    vm.utilizationRate = 0;
    vm.init = function() {
      var cardId = $routeParams.cardId;
      vm.loadCardDetails(cardId);
    };
    vm.loadCardDetails = function(cardId) {
      vm.loading = true;
      CardService.getCardDetails(cardId).then(function(card) {
        vm.card = card;
        vm.utilizationRate = MetricsCalculatorService.calculateUtilizationRate(card.outstandingAmount, card.creditLimit);
        return CardService.getCardSpending(cardId);
      }).then(function(spending) {
        vm.spending = spending;
        vm.loading = false;
      }, function(error) {
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();