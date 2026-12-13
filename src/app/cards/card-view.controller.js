(function() {
  'use strict';
  angular.module('app.cards').controller('CardViewController', ['$scope', '$location', 'CreditCardService', function($scope, $location, CreditCardService) {
    var vm = this;
    vm.loading = true;
    vm.cards = [];
    vm.selectedCard = null;
    vm.error = null;
    vm.selectCard = function(cardId) {
      var startTime = Date.now();
      CreditCardService.getCardById(cardId).then(function(card) {
        vm.selectedCard = card;
        var elapsed = Date.now() - startTime;
        console.log('Card switching time: ' + elapsed + 'ms');
        $scope.$apply();
      });
    };
    CreditCardService.getAll().then(function(cards) {
      vm.cards = cards;
      if (cards.length > 0) {
        vm.selectedCard = cards[0];
      }
      vm.loading = false;
      $scope.$apply();
    }).catch(function(err) {
      vm.error = 'Failed to load cards';
      vm.loading = false;
      $scope.$apply();
    });
  }]);
})();