(function() {
  'use strict';
  angular.module('app.cards').controller('CardDetailsController', CardDetailsController);
  CardDetailsController.$inject = ['CardDataFactory', 'CardSpendAnalysisService', '$stateParams', '$scope', '$state'];
  function CardDetailsController(CardDataFactory, CardSpendAnalysisService, $stateParams, $scope, $state) {
    var vm = this;
    vm.card = null;
    vm.spendSummary = null;
    vm.loading = true;
    vm.error = null;
    vm.goBack = goBack;
    activate();
    function activate() {
      var cardId = $stateParams.cardId;
      if (!cardId) {
        vm.error = 'Invalid card ID';
        vm.loading = false;
        return;
      }
      loadCardDetails(cardId);
    }
    function loadCardDetails(cardId) {
      vm.loading = true;
      vm.error = null;
      CardDataFactory.getCardById(cardId).then(function(card) {
        vm.card = card;
        return CardSpendAnalysisService.getSpendSummary(cardId);
      }).then(function(summary) {
        vm.spendSummary = summary;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load card details. Please try again.';
        vm.loading = false;
      });
    }
    function goBack() {
      $state.go('cards');
    }
  }
})();