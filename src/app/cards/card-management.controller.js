(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardManagementController', ['CardDataService', 'AuthFactory', '$scope', function(CardDataService, AuthFactory, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardSpendData = null;
    vm.loading = true;
    vm.error = null;
    function init() {
      AuthFactory.validateUser().then(function(auth) {
        if (auth.valid) {
          return CardDataService.getAllCards();
        }
      }).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load cards';
        vm.loading = false;
        $scope.$apply();
      });
    }
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      CardDataService.getCardSpend(card.cardId).then(function(spendData) {
        vm.cardSpendData = spendData;
        $scope.$apply();
      });
    };
    init();
  }]);
})();