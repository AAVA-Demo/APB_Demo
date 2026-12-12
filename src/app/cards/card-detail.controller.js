(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['CardManagementService', '$routeParams', '$scope', function(CardManagementService, $routeParams, $scope) {
      var vm = this;
      vm.cardId = $routeParams.cardId;
      vm.card = null;
      vm.spendAnalysis = null;
      vm.loading = true;
      vm.loadCardDetails = function() {
        vm.loading = true;
        CardManagementService.getAllCards().then(function(cards) {
          vm.card = cards.find(function(c) { return c.cardId === vm.cardId; });
          return CardManagementService.getCardSpendAnalysis(vm.cardId);
        }).then(function(analysis) {
          vm.spendAnalysis = analysis;
          vm.loading = false;
        }).catch(function(error) {
          vm.loading = false;
          console.error('Failed to load card details', error);
        });
      };
      vm.loadCardDetails();
    }]);
})();